import { RepoInput } from "@/components/RepoInput";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center gap-8 px-4 py-16">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">RepoMentor AI</h1>
        <p className="mt-3 text-lg text-muted-foreground">
          GitHub 저장소를 분석하고 학습 로드맵과 실습 과제를 생성합니다.
        </p>
      </div>
      <RepoInput />
      <p className="text-center text-sm text-muted-foreground">
        예: https://github.com/langchain-ai/langgraph
      </p>
    </main>
  );
}
