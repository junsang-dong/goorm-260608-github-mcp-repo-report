import { AnalysisView } from "@/components/AnalysisView";
import { RepoInput } from "@/components/RepoInput";
import Link from "next/link";
import { redirect } from "next/navigation";

interface AnalyzePageProps {
  searchParams: Promise<{ url?: string }>;
}

export default async function AnalyzePage({ searchParams }: AnalyzePageProps) {
  const { url } = await searchParams;

  if (!url) {
    redirect("/");
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="text-sm text-muted-foreground hover:underline">
          ← 홈으로
        </Link>
        <RepoInput defaultUrl={url} />
      </div>
      <AnalysisView url={url} />
    </main>
  );
}
