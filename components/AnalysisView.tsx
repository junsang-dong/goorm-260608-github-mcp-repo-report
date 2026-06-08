"use client";

import { AnalysisPanel } from "@/components/AnalysisPanel";
import { LearningRoadmap } from "@/components/LearningRoadmap";
import { PracticeLab } from "@/components/PracticeLab";
import { RepoTree } from "@/components/RepoTree";
import { Skeleton } from "@/components/ui/skeleton";
import type { RepoAnalysis } from "@/types/repo";
import { useEffect, useState } from "react";

interface AnalysisViewProps {
  url: string;
}

export function AnalysisView({ url }: AnalysisViewProps) {
  const [analysis, setAnalysis] = useState<RepoAnalysis | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function run() {
      setLoading(true);
      setError("");

      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url }),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error ?? "분석에 실패했습니다.");
        }

        if (!cancelled) setAnalysis(data);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "분석에 실패했습니다.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [url]);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="grid gap-6 lg:grid-cols-3">
          <Skeleton className="h-96" />
          <Skeleton className="h-96 lg:col-span-2" />
        </div>
        <Skeleton className="h-64" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-md border border-destructive/50 bg-destructive/10 p-4 text-destructive">
        {error}
      </div>
    );
  }

  if (!analysis) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold">
            {analysis.meta.owner}/{analysis.meta.repo}
          </h1>
          <p className="text-sm text-muted-foreground">{analysis.meta.url}</p>
        </div>
        <p className="text-xs text-muted-foreground">
          분석 완료 ({(analysis.durationMs / 1000).toFixed(1)}초)
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-lg border p-4 lg:col-span-1">
          <RepoTree
            fileTree={analysis.fileTree}
            keyFiles={analysis.discovery.keyFiles}
          />
        </div>
        <div className="lg:col-span-2">
          <AnalysisPanel
            discovery={analysis.discovery}
            architecture={analysis.architecture}
            stars={analysis.meta.stars}
            language={analysis.meta.language}
          />
        </div>
      </div>

      <LearningRoadmap learning={analysis.learning} />
      <PracticeLab practice={analysis.practice} />
    </div>
  );
}
