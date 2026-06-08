"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ArchitectureResult, DiscoveryResult } from "@/types/repo";

interface AnalysisPanelProps {
  discovery: DiscoveryResult;
  architecture: ArchitectureResult;
  stars: number;
  language: string | null;
}

const difficultyLabels = {
  beginner: "입문",
  intermediate: "중급",
  advanced: "고급",
} as const;

const layerLabels: Record<keyof Omit<ArchitectureResult, "overview">, string> = {
  frontend: "Frontend",
  backend: "Backend",
  api: "API Layer",
  database: "Database",
  infra: "Infra",
};

export function AnalysisPanel({
  discovery,
  architecture,
  stars,
  language,
}: AnalysisPanelProps) {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">프로젝트 분석</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground">목적</p>
            <p className="mt-1">{discovery.purpose}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">요약</p>
            <p className="mt-1">{discovery.summary}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">
              난이도: {difficultyLabels[discovery.difficulty]}
            </Badge>
            <Badge variant="outline">⭐ {stars.toLocaleString()}</Badge>
            {language && <Badge variant="outline">{language}</Badge>}
          </div>
          <div>
            <p className="mb-2 text-sm text-muted-foreground">기술 스택</p>
            <div className="flex flex-wrap gap-2">
              {discovery.techStack.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">아키텍처</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm">{architecture.overview}</p>
          {(Object.keys(layerLabels) as Array<keyof typeof layerLabels>).map(
            (layer) => {
              const data = architecture[layer];
              return (
                <div key={layer} className="rounded-md border p-3">
                  <h4 className="font-medium">{layerLabels[layer]}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {data.description}
                  </p>
                  {data.technologies.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {data.technologies.map((t) => (
                        <Badge key={t} variant="outline" className="text-xs">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  )}
                  {data.keyPaths.length > 0 && (
                    <ul className="mt-2 space-y-0.5 font-mono text-xs text-muted-foreground">
                      {data.keyPaths.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            }
          )}
        </CardContent>
      </Card>
    </div>
  );
}
