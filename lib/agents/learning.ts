import { runAgent } from "@/lib/openai";
import { buildLearningPrompt, LEARNING_SYSTEM } from "@/lib/prompts";
import type {
  ArchitectureResult,
  DiscoveryResult,
  LearningResult,
} from "@/types/repo";
import { learningSchema } from "./schemas";

export async function runLearningAgent(
  discovery: DiscoveryResult,
  architecture: ArchitectureResult
): Promise<LearningResult> {
  const prompt = buildLearningPrompt(discovery, architecture);
  return runAgent(LEARNING_SYSTEM, prompt, learningSchema);
}
