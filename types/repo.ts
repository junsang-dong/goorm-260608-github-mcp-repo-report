export interface RepoMeta {
  owner: string;
  repo: string;
  url: string;
  description: string;
  stars: number;
  language: string | null;
  defaultBranch: string;
}

export interface FileTreeNode {
  path: string;
  type: "file" | "dir";
  children?: FileTreeNode[];
}

export interface CommitSummary {
  sha: string;
  message: string;
  date: string;
  author: string;
}

export interface IssueSummary {
  number: number;
  title: string;
  state: string;
  labels: string[];
}

export interface RawRepoData {
  meta: RepoMeta;
  readme: string;
  fileTree: FileTreeNode[];
  filePaths: string[];
  commits: CommitSummary[];
  issues: IssueSummary[];
}

export interface KeyFile {
  path: string;
  importance: string;
}

export interface DiscoveryResult {
  purpose: string;
  techStack: string[];
  difficulty: "beginner" | "intermediate" | "advanced";
  keyFiles: KeyFile[];
  summary: string;
}

export interface ArchitectureLayer {
  description: string;
  technologies: string[];
  keyPaths: string[];
}

export interface ArchitectureResult {
  frontend: ArchitectureLayer;
  backend: ArchitectureLayer;
  api: ArchitectureLayer;
  database: ArchitectureLayer;
  infra: ArchitectureLayer;
  overview: string;
}

export interface LearningStep {
  order: number;
  title: string;
  files: string[];
  description: string;
}

export interface LearningResult {
  beginner: LearningStep[];
  intermediate: LearningStep[];
  advanced: LearningStep[];
}

export interface PracticeTask {
  title: string;
  difficulty: "easy" | "medium" | "hard";
  estimatedTime: string;
  description: string;
  hints: string[];
}

export interface PracticeResult {
  tasks: PracticeTask[];
}

export interface RepoAnalysis {
  meta: RepoMeta;
  fileTree: FileTreeNode[];
  discovery: DiscoveryResult;
  architecture: ArchitectureResult;
  learning: LearningResult;
  practice: PracticeResult;
  durationMs: number;
}
