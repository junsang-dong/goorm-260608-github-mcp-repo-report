import { analyzeRepo } from "@/lib/agents/orchestrator";
import { parseGitHubUrl } from "@/lib/github-mcp";
import { NextResponse } from "next/server";
import { z } from "zod";

export const maxDuration = 60;

const requestSchema = z.object({
  url: z.string().url("유효한 URL을 입력해주세요."),
});

export async function POST(request: Request) {
  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(
      { error: "OPENAI_API_KEY가 설정되지 않았습니다. .env.local을 확인해주세요." },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const { url } = requestSchema.parse(body);

    parseGitHubUrl(url);

    const analysis = await analyzeRepo(url);
    return NextResponse.json(analysis);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.issues[0]?.message ?? "잘못된 요청입니다." },
        { status: 400 }
      );
    }

    const message =
      error instanceof Error ? error.message : "분석 중 오류가 발생했습니다.";

    if (message.includes("Not Found") || message.includes("404")) {
      return NextResponse.json(
        { error: "저장소를 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    if (message.includes("rate limit")) {
      return NextResponse.json(
        { error: "GitHub API 요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요." },
        { status: 429 }
      );
    }

    if (
      message.includes("유효하지 않은") ||
      message.includes("GitHub 저장소") ||
      message.includes("owner/repo")
    ) {
      return NextResponse.json({ error: message }, { status: 400 });
    }

    console.error("Analysis error:", error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
