import { runAgent } from "@/lib/openai";
import { buildDiscoveryPrompt, DISCOVERY_SYSTEM } from "@/lib/prompts";
import type { DiscoveryResult, RawRepoData } from "@/types/repo";
import { discoverySchema } from "./schemas";

export async function runDiscoveryAgent(
  data: RawRepoData
): Promise<DiscoveryResult> {
  const prompt = buildDiscoveryPrompt({
    owner: data.meta.owner,
    repo: data.meta.repo,
    description: data.meta.description,
    readme: data.readme,
    filePaths: data.filePaths,
    commits: data.commits,
    issues: data.issues,
  });

  return runAgent(DISCOVERY_SYSTEM, prompt, discoverySchema);
}
