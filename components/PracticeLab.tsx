"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { PracticeResult } from "@/types/repo";

interface PracticeLabProps {
  practice: PracticeResult;
}

const difficultyLabels = {
  easy: "쉬움",
  medium: "보통",
  hard: "어려움",
} as const;

export function PracticeLab({ practice }: PracticeLabProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>실습 Lab</CardTitle>
      </CardHeader>
      <CardContent>
        {practice.tasks.length === 0 ? (
          <p className="text-sm text-muted-foreground">실습 과제가 없습니다.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {practice.tasks.map((task) => (
              <div key={task.title} className="rounded-md border p-4">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-medium">{task.title}</h4>
                  <Badge variant="outline">
                    {difficultyLabels[task.difficulty]}
                  </Badge>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  예상 시간: {task.estimatedTime}
                </p>
                <p className="mt-2 text-sm">{task.description}</p>
                {task.hints.length > 0 && (
                  <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                    {task.hints.map((hint) => (
                      <li key={hint}>• {hint}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
