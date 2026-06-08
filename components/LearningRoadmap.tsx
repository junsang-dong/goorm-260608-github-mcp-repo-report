"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { LearningResult, LearningStep } from "@/types/repo";

interface LearningRoadmapProps {
  learning: LearningResult;
}

function StepList({ steps }: { steps: LearningStep[] }) {
  if (steps.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">학습 단계가 없습니다.</p>
    );
  }

  return (
    <ol className="space-y-3">
      {steps.map((step) => (
        <li key={step.order} className="rounded-md border p-3">
          <div className="flex items-center gap-2">
            <Badge variant="secondary">{step.order}단계</Badge>
            <h4 className="font-medium">{step.title}</h4>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
          {step.files.length > 0 && (
            <ul className="mt-2 space-y-0.5 font-mono text-xs text-primary">
              {step.files.map((file) => (
                <li key={file}>{file}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

export function LearningRoadmap({ learning }: LearningRoadmapProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>학습 로드맵</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="beginner">
          <TabsList>
            <TabsTrigger value="beginner">입문</TabsTrigger>
            <TabsTrigger value="intermediate">중급</TabsTrigger>
            <TabsTrigger value="advanced">고급</TabsTrigger>
          </TabsList>
          <TabsContent value="beginner" className="mt-4">
            <StepList steps={learning.beginner} />
          </TabsContent>
          <TabsContent value="intermediate" className="mt-4">
            <StepList steps={learning.intermediate} />
          </TabsContent>
          <TabsContent value="advanced" className="mt-4">
            <StepList steps={learning.advanced} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
