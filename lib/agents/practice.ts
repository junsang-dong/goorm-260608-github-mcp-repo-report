import { runAgent } from "@/lib/openai";
import { buildPracticePrompt, PRACTICE_SYSTEM } from "@/lib/prompts";
import type {
  DiscoveryResult,
  LearningResult,
  PracticeResult,
} from "@/types/repo";
import { practiceSchema } from "./schemas";

export async function runPracticeAgent(
  discovery: DiscoveryResult,
  learning: LearningResult
): Promise<PracticeResult> {
  const prompt = buildPracticePrompt(discovery, learning);
  return runAgent(PRACTICE_SYSTEM, prompt, practiceSchema);
}
