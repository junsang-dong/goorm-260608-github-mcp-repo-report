import { fetchRepoData } from "@/lib/github-mcp";
import type { RepoAnalysis } from "@/types/repo";
import { runArchitectureAgent } from "./architecture";
import { runDiscoveryAgent } from "./discovery";
import { runLearningAgent } from "./learning";
import { runPracticeAgent } from "./practice";

export async function analyzeRepo(url: string): Promise<RepoAnalysis> {
  const start = Date.now();

  const rawData = await fetchRepoData(url);
  const discovery = await runDiscoveryAgent(rawData);
  const architecture = await runArchitectureAgent(
    discovery,
    rawData.filePaths
  );
  const learning = await runLearningAgent(discovery, architecture);
  const practice = await runPracticeAgent(discovery, learning);

  return {
    meta: rawData.meta,
    fileTree: rawData.fileTree,
    discovery,
    architecture,
    learning,
    practice,
    durationMs: Date.now() - start,
  };
}
