import { openai } from "@ai-sdk/openai";
import { generateObject } from "ai";
import type { z } from "zod";

export const analysisModel = openai("gpt-4o");

export async function runAgent<T extends z.ZodType>(
  system: string,
  prompt: string,
  schema: T
): Promise<z.infer<T>> {
  const { object } = await generateObject({
    model: analysisModel,
    system,
    prompt,
    schema: schema as z.ZodType<z.infer<T>>,
  });
  return object as z.infer<T>;
}
