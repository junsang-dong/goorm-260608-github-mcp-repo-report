import { runAgent } from "@/lib/openai";
import { ARCHITECTURE_SYSTEM, buildArchitecturePrompt } from "@/lib/prompts";
import type { ArchitectureResult, DiscoveryResult } from "@/types/repo";
import { architectureSchema } from "./schemas";

export async function runArchitectureAgent(
  discovery: DiscoveryResult,
  filePaths: string[]
): Promise<ArchitectureResult> {
  const prompt = buildArchitecturePrompt(discovery, filePaths);
  return runAgent(ARCHITECTURE_SYSTEM, prompt, architectureSchema);
}
