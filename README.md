# RepoMentor AI

AI 기반 GitHub 저장소 학습 분석 에이전트입니다. GitHub Repository URL을 입력하면 프로젝트 구조 분석, 핵심 파일 탐색, 학습 로드맵, 실습 과제를 자동 생성합니다.

## 이번 작업 요약

명세서([`REF/GitHub Repository 분석 에이전트.md`](REF/GitHub%20Repository%20%EB%B6%84%EC%84%9D%20%EC%97%90%EC%9D%B4%EC%A0%84%ED%8A%B8.md))를 기반으로 **RepoMentor AI MVP**를 처음부터 구현했습니다.

### 구현된 주요 기능

| 기능 | 설명 |
|------|------|
| Repository Discovery | README, 파일 트리, 최근 커밋, 이슈 기반 프로젝트 파악 |
| Architecture Analysis | Frontend / Backend / API / Database / Infra 레이어 분석 |
| Learning Roadmap | 입문 / 중급 / 고급 단계별 학습 경로 생성 |
| Practice Lab | 난이도·예상 시간이 포함된 실습 과제 생성 |

### 시스템 아키텍처

```
사용자 URL 입력 → POST /api/analyze → Orchestrator
  → Discovery Agent → Architecture Agent → Learning Agent → Practice Agent
  → 분석 결과 UI (/analyze)
```

- **프론트엔드**: Next.js App Router + Shadcn/ui
- **백엔드**: Next.js Route Handlers (`/api/analyze`)
- **GitHub 데이터**: `@octokit/rest` 기반 `lib/github-mcp.ts` (MVP용 MCP 호환 레이어)
- **AI**: OpenAI GPT-4o + Vercel AI SDK structured output

### 화면 구성

- **Home (`/`)** — GitHub 저장소 URL 입력
- **Analyze (`/analyze?url=...`)** — 파일 트리, 프로젝트 분석, 학습 로드맵, 실습 Lab

## 오류 수정 사항

| 항목 | 내용 |
|------|------|
| `lib/github-mcp.ts` TypeScript 오류 | Octokit `getReadme` raw 응답 타입 불일치 → base64 디코딩 방식으로 수정 |
| `lib/openai.ts` 타입 오류 | Zod v4 + AI SDK `generateObject` 호환을 위한 타입 캐스팅 적용 |
| ESLint 경고 | `buildFileTree` 내 미사용 변수 `segment` 제거 |
| API 키 누락 처리 | `OPENAI_API_KEY` 미설정 시 한국어 안내 메시지 반환 |
| GitHub API rate limit | `GITHUB_TOKEN` 선택 설정으로 인증 요청 지원 (한도 완화) |
| 대용량 저장소 대응 | 파일 트리 depth 3, 최대 200개로 제한해 타임아웃·토큰 비용 방지 |

## 기술 스택

- Next.js 16 (App Router)
- React 19, TypeScript, Tailwind CSS, Shadcn/ui
- OpenAI (GPT-4o) via Vercel AI SDK
- GitHub API (`@octokit/rest`)

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

```bash
cp .env.example .env.local
```

`.env.local`에 다음 값을 설정합니다:

| 변수 | 필수 | 설명 |
|------|------|------|
| `OPENAI_API_KEY` | ✅ | OpenAI API Key |
| `GITHUB_TOKEN` | ⬜ | GitHub PAT (public repo rate limit 완화) |

### 3. 개발 서버 실행

```bash
npm run dev
# 특정 포트 예시
npm run dev -- -p 5161
```

브라우저에서 [http://localhost:3000](http://localhost:3000) (또는 지정한 포트)을 열고 GitHub 저장소 URL을 입력하세요.

**예시 URL**
- `https://github.com/langchain-ai/langgraph`
- `https://github.com/modelcontextprotocol/servers`

## API

### `POST /api/analyze`

**요청**

```json
{
  "url": "https://github.com/langchain-ai/langgraph"
}
```

**응답**: `RepoAnalysis` 객체 (`discovery`, `architecture`, `learning`, `practice`, `fileTree` 포함)

**에러 코드**

| 코드 | 설명 |
|------|------|
| 400 | 잘못된 URL 형식 |
| 404 | 저장소 없음 |
| 429 | GitHub API rate limit 초과 |
| 500 | 분석 실패 / API 키 미설정 |

## 프로젝트 구조

```
app/
├── page.tsx              # Home
├── analyze/page.tsx      # 분석 결과
└── api/analyze/route.ts  # 분석 API
components/
├── RepoInput.tsx
├── RepoTree.tsx
├── AnalysisPanel.tsx
├── LearningRoadmap.tsx
├── PracticeLab.tsx
└── AnalysisView.tsx
lib/
├── github-mcp.ts         # GitHub API 레이어
├── openai.ts             # OpenAI 연동
├── prompts.ts            # 에이전트 프롬프트
└── agents/               # 4개 에이전트 + orchestrator
types/repo.ts             # 타입 정의
```

## 제한 사항 (MVP)

- Public repository만 지원
- PDF 리포트 생성 미포함 (V2 예정)
- 대용량 repo는 파일 트리 200개, depth 3으로 제한
- 분석 1회당 OpenAI API 4회 호출 (에이전트 순차 실행)

## V2 로드맵

- PDF 리포트 생성
- Repository 비교 분석
- AI Tutor (코드 Q&A)
- Supabase 분석 이력 저장
- GitHub MCP Server 직접 연동

## 라이선스

MIT
