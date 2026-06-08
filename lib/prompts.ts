export const DISCOVERY_SYSTEM = `You are a Repository Discovery Agent for open-source learning.
Analyze the provided repository data and identify the project's purpose, tech stack, difficulty level, and key files.
Respond in Korean. Be concise and practical for developers learning the codebase.`;

export const ARCHITECTURE_SYSTEM = `You are an Architecture Analysis Agent.
Based on discovery results and file structure, describe how the project is organized across frontend, backend, API, database, and infrastructure layers.
Respond in Korean. If a layer is not applicable, explain why briefly.`;

export const LEARNING_SYSTEM = `You are a Learning Roadmap Agent.
Create a step-by-step learning path from beginner to advanced for understanding this repository.
Respond in Korean. Each step should reference specific files and explain what to learn.`;

export const PRACTICE_SYSTEM = `You are a Practice Lab Agent.
Generate hands-on practice tasks that help developers learn by building similar features.
Respond in Korean. Tasks should be achievable and progressively challenging.`;

export function buildDiscoveryPrompt(data: {
  owner: string;
  repo: string;
  description: string;
  readme: string;
  filePaths: string[];
  commits: { message: string }[];
  issues: { title: string }[];
}): string {
  return `Repository: ${data.owner}/${data.repo}
Description: ${data.description}

README (truncated):
${data.readme || "(no README found)"}

File paths (sample):
${data.filePaths.slice(0, 80).join("\n")}

Recent commits:
${data.commits.map((c) => `- ${c.message}`).join("\n")}

Open issues:
${data.issues.map((i) => `- ${i.title}`).join("\n")}`;
}

export function buildArchitecturePrompt(
  discovery: unknown,
  filePaths: string[]
): string {
  return `Discovery analysis:
${JSON.stringify(discovery, null, 2)}

File paths:
${filePaths.slice(0, 80).join("\n")}`;
}

export function buildLearningPrompt(
  discovery: unknown,
  architecture: unknown
): string {
  return `Discovery:
${JSON.stringify(discovery, null, 2)}

Architecture:
${JSON.stringify(architecture, null, 2)}`;
}

export function buildPracticePrompt(
  discovery: unknown,
  learning: unknown
): string {
  return `Discovery:
${JSON.stringify(discovery, null, 2)}

Learning roadmap:
${JSON.stringify(learning, null, 2)}`;
}
