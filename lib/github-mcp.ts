import { Octokit } from "@octokit/rest";
import type {
  CommitSummary,
  FileTreeNode,
  IssueSummary,
  RawRepoData,
  RepoMeta,
} from "@/types/repo";

const MAX_FILES = 200;
const MAX_DEPTH = 3;

function getOctokit(): Octokit {
  const token = process.env.GITHUB_TOKEN;
  return new Octokit(token ? { auth: token } : undefined);
}

export function parseGitHubUrl(url: string): { owner: string; repo: string } {
  let parsed: URL;
  try {
    parsed = new URL(url.trim());
  } catch {
    throw new Error("유효하지 않은 URL입니다.");
  }

  if (parsed.hostname !== "github.com") {
    throw new Error("GitHub 저장소 URL만 지원합니다.");
  }

  const parts = parsed.pathname.split("/").filter(Boolean);
  if (parts.length < 2) {
    throw new Error("owner/repo 형식의 GitHub URL을 입력해주세요.");
  }

  return {
    owner: parts[0],
    repo: parts[1].replace(/\.git$/, ""),
  };
}

function getPathDepth(path: string): number {
  return path.split("/").length;
}

function buildFileTree(paths: string[]): FileTreeNode[] {
  const root: FileTreeNode[] = [];

  for (const filePath of paths) {
    const segments = filePath.split("/");
    let current = root;

    for (let i = 0; i < segments.length; i++) {
      const isFile = i === segments.length - 1;
      const currentPath = segments.slice(0, i + 1).join("/");

      let node = current.find((n) => n.path === currentPath);
      if (!node) {
        node = {
          path: currentPath,
          type: isFile ? "file" : "dir",
          children: isFile ? undefined : [],
        };
        current.push(node);
      }

      if (!isFile && node.children) {
        current = node.children;
      }
    }
  }

  return root;
}

export async function fetchRepoMeta(
  owner: string,
  repo: string
): Promise<RepoMeta> {
  const octokit = getOctokit();
  const { data } = await octokit.repos.get({ owner, repo });

  return {
    owner,
    repo,
    url: data.html_url,
    description: data.description ?? "",
    stars: data.stargazers_count,
    language: data.language,
    defaultBranch: data.default_branch,
  };
}

export async function fetchReadme(owner: string, repo: string): Promise<string> {
  const octokit = getOctokit();
  try {
    const { data } = await octokit.repos.getReadme({ owner, repo });
    if ("content" in data && typeof data.content === "string") {
      return Buffer.from(data.content, "base64")
        .toString("utf-8")
        .slice(0, 8000);
    }
    return "";
  } catch {
    return "";
  }
}

export async function fetchFileTree(
  owner: string,
  repo: string,
  branch: string
): Promise<{ tree: FileTreeNode[]; paths: string[] }> {
  const octokit = getOctokit();
  const { data: refData } = await octokit.git.getRef({
    owner,
    repo,
    ref: `heads/${branch}`,
  });

  const { data: treeData } = await octokit.git.getTree({
    owner,
    repo,
    tree_sha: refData.object.sha,
    recursive: "1",
  });

  const paths = (treeData.tree ?? [])
    .filter((item) => item.type === "blob" && item.path)
    .map((item) => item.path!)
    .filter((path) => getPathDepth(path) <= MAX_DEPTH)
    .slice(0, MAX_FILES);

  return {
    tree: buildFileTree(paths),
    paths,
  };
}

export async function fetchRecentCommits(
  owner: string,
  repo: string,
  limit = 5
): Promise<CommitSummary[]> {
  const octokit = getOctokit();
  const { data } = await octokit.repos.listCommits({ owner, repo, per_page: limit });

  return data.map((commit) => ({
    sha: commit.sha.slice(0, 7),
    message: commit.commit.message.split("\n")[0],
    date: commit.commit.author?.date ?? "",
    author: commit.commit.author?.name ?? "unknown",
  }));
}

export async function fetchOpenIssues(
  owner: string,
  repo: string,
  limit = 5
): Promise<IssueSummary[]> {
  const octokit = getOctokit();
  const { data } = await octokit.issues.listForRepo({
    owner,
    repo,
    state: "open",
    per_page: limit,
  });

  return data
    .filter((issue) => !issue.pull_request)
    .map((issue) => ({
      number: issue.number,
      title: issue.title,
      state: issue.state,
      labels: issue.labels.map((l) => (typeof l === "string" ? l : l.name ?? "")),
    }));
}

export async function fetchRepoData(url: string): Promise<RawRepoData> {
  const { owner, repo } = parseGitHubUrl(url);
  const meta = await fetchRepoMeta(owner, repo);
  const [readme, fileTreeResult, commits, issues] = await Promise.all([
    fetchReadme(owner, repo),
    fetchFileTree(owner, repo, meta.defaultBranch),
    fetchRecentCommits(owner, repo),
    fetchOpenIssues(owner, repo),
  ]);

  return {
    meta,
    readme,
    fileTree: fileTreeResult.tree,
    filePaths: fileTreeResult.paths,
    commits,
    issues,
  };
}
