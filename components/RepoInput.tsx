"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface RepoInputProps {
  defaultUrl?: string;
}

export function RepoInput({ defaultUrl = "" }: RepoInputProps) {
  const router = useRouter();
  const [url, setUrl] = useState(defaultUrl);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!url.trim()) {
      setError("GitHub 저장소 URL을 입력해주세요.");
      return;
    }

    try {
      const parsed = new URL(url.trim());
      if (parsed.hostname !== "github.com") {
        setError("GitHub 저장소 URL만 지원합니다.");
        return;
      }
    } catch {
      setError("유효한 URL을 입력해주세요.");
      return;
    }

    router.push(`/analyze?url=${encodeURIComponent(url.trim())}`);
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-2xl flex-col gap-3">
      <div className="flex gap-2">
        <Input
          type="url"
          placeholder="https://github.com/owner/repo"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="flex-1"
        />
        <Button type="submit">Analyze</Button>
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </form>
  );
}
