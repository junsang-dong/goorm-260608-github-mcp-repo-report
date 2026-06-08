# GitHub Repository 분석 에이전트

## (Next.js + GitHub MCP + AI Agent 기반 기술명세서)

---

# 1. 프로젝트 개요

## 프로젝트명

**RepoMentor AI**
(부제: AI 기반 GitHub 저장소 학습 분석 에이전트)

---

## 문제 정의

오픈소스 프로젝트는 수십~수백 개의 폴더와 수천 개의 파일로 구성되어 있다.

초보 개발자나 바이브코더는 다음과 같은 문제를 겪는다.

* 어디부터 읽어야 하는가?
* 핵심 파일은 무엇인가?
* 학습 순서는 어떻게 되는가?
* 실제로 따라 만들어볼 수 있는 예제는 무엇인가?

GitHub에는 훌륭한 프로젝트가 많지만

> "무엇을 공부해야 하는지 알려주는 AI"

는 거의 없다.

---

## 목표

GitHub Repository URL을 입력하면

AI 에이전트가 자동으로

* 프로젝트 구조 분석
* 핵심 파일 탐색
* 기술 스택 분석
* 학습 로드맵 생성
* 실습 과제 생성

을 수행한다.

---

# 2. 시스템 아키텍처

```text
┌───────────────────────┐
│      Next.js UI       │
└──────────┬────────────┘
           │
           ▼

┌───────────────────────┐
│  Analysis API Route   │
└──────────┬────────────┘
           │

           ▼

┌───────────────────────┐
│     Planner Agent     │
└──────────┬────────────┘
           │

 ┌─────────┴─────────┐
 ▼                   ▼

GitHub MCP      LLM
Server          (GPT / Claude)

 ▼
Repository

```

---

# 3. 기술 스택

## Frontend

```text
Next.js 15
React 19
TypeScript
Tailwind CSS
Shadcn/ui
```

---

## Backend

```text
Next.js Route Handlers

/app/api/*
```

---

## AI

### 추천

| 모델            | 역할          |
| ------------- | ----------- |
| GPT-5.5       | 코드 분석       |
| Claude Sonnet | 대규모 Repo 분석 |
| Gemini        | README 분석   |

---

## MCP

### 핵심

[GitHub MCP Server](https://github.com/github/github-mcp-server?utm_source=chatgpt.com)

---

## Database

초기 MVP

```text
없음
```

확장

```text
Supabase
```

---

# 4. 에이전트 구조

## Agent 1

### Repository Discovery Agent

역할

```text
Repository 탐색
```

수집 정보

```text
README

폴더 구조

파일 목록

최근 Commit

Issue
```

---

## Agent 2

### Architecture Agent

역할

```text
프로젝트 구조 분석
```

출력

```text
Frontend

Backend

API Layer

Database

Infra
```

---

## Agent 3

### Learning Agent

역할

```text
학습 순서 생성
```

예시

```text
1단계

README

2단계

package.json

3단계

src/

4단계

API

5단계

Deploy
```

---

## Agent 4

### Practice Agent

역할

```text
실습 과제 생성
```

예시

```text
Todo App 만들어보기

Auth 추가하기

DB 연결하기
```

---

# 5. 주요 기능

## 기능 1

### Repository 분석

입력

```text
https://github.com/langchain-ai/langgraph
```

출력

```text
프로젝트 목적

주요 기술

구조

난이도
```

---

## 기능 2

### 핵심 파일 탐색

출력 예시

```text
README.md

package.json

src/graph.ts

src/agent.ts
```

각 파일에 대해

```text
왜 중요한지
```

설명

---

## 기능 3

### 학습 로드맵 생성

출력

```text
입문

중급

고급
```

---

## 기능 4

### Repo 요약 리포트

PDF 생성

```text
Architecture

Learning Guide

Practice
```

---

# 6. 화면 구성

## Home

```text
Repository URL 입력

[Analyze]
```

---

## Analysis Page

좌측

```text
Repository Tree
```

우측

```text
AI Analysis
```

---

## Learning Roadmap

```text
Beginner

Intermediate

Advanced
```

---

## Practice Lab

```text
실습 과제

난이도

예상 시간
```

---

# 7. Next.js 디렉토리 구조

```text
app/
│
├── page.tsx
├── analyze/
│   └── page.tsx
│
├── api/
│   └── analyze/
│       └── route.ts
│
components/
│
├── RepoInput.tsx
├── RepoTree.tsx
├── AnalysisPanel.tsx
├── LearningRoadmap.tsx
├── PracticeLab.tsx
│
lib/
│
├── github-mcp.ts
├── openai.ts
├── prompts.ts
│
types/
│
├── repo.ts
│
public/
```

---

# 8. 분석 워크플로우

```text
사용자 URL 입력

↓

GitHub MCP 호출

↓

Repository 구조 수집

↓

Planner Agent

↓

Architecture Agent

↓

Learning Agent

↓

Practice Agent

↓

결과 통합

↓

UI 출력
```

---

# 9. 향후 확장 로드맵

## V2

### Repository 비교

예시

```text
LangGraph

VS

CrewAI

VS

AutoGen
```

차이 분석

---

## V3

### AI Tutor

예시

```text
LangGraph의 StateGraph가 뭐야?
```

AI가 코드와 함께 설명

---

## V4

### GitHub 강의 자동 생성

Repository 분석 후

자동 생성

```text
슬라이드

워크북

실습자료

퀴즈
```

---
