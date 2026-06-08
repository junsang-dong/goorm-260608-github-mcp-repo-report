import { z } from "zod";

export const discoverySchema = z.object({
  purpose: z.string(),
  techStack: z.array(z.string()),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]),
  keyFiles: z.array(
    z.object({
      path: z.string(),
      importance: z.string(),
    })
  ),
  summary: z.string(),
});

export const architectureLayerSchema = z.object({
  description: z.string(),
  technologies: z.array(z.string()),
  keyPaths: z.array(z.string()),
});

export const architectureSchema = z.object({
  frontend: architectureLayerSchema,
  backend: architectureLayerSchema,
  api: architectureLayerSchema,
  database: architectureLayerSchema,
  infra: architectureLayerSchema,
  overview: z.string(),
});

export const learningStepSchema = z.object({
  order: z.number(),
  title: z.string(),
  files: z.array(z.string()),
  description: z.string(),
});

export const learningSchema = z.object({
  beginner: z.array(learningStepSchema),
  intermediate: z.array(learningStepSchema),
  advanced: z.array(learningStepSchema),
});

export const practiceSchema = z.object({
  tasks: z.array(
    z.object({
      title: z.string(),
      difficulty: z.enum(["easy", "medium", "hard"]),
      estimatedTime: z.string(),
      description: z.string(),
      hints: z.array(z.string()),
    })
  ),
});
