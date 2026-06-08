"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import type { FileTreeNode, KeyFile } from "@/types/repo";
import { FileIcon, FolderIcon, StarIcon } from "lucide-react";

interface RepoTreeProps {
  fileTree: FileTreeNode[];
  keyFiles: KeyFile[];
}

function TreeNode({ node, depth = 0 }: { node: FileTreeNode; depth?: number }) {
  const name = node.path.split("/").pop() ?? node.path;
  const Icon = node.type === "dir" ? FolderIcon : FileIcon;

  return (
    <div>
      <div
        className="flex items-center gap-1.5 py-0.5 text-sm text-muted-foreground"
        style={{ paddingLeft: `${depth * 12}px` }}
      >
        <Icon className="size-3.5 shrink-0" />
        <span className="truncate">{name}</span>
      </div>
      {node.children?.map((child) => (
        <TreeNode key={child.path} node={child} depth={depth + 1} />
      ))}
    </div>
  );
}

export function RepoTree({ fileTree, keyFiles }: RepoTreeProps) {
  return (
    <div className="flex h-full flex-col gap-4">
      {keyFiles.length > 0 && (
        <div>
          <h3 className="mb-2 flex items-center gap-1.5 text-sm font-medium">
            <StarIcon className="size-4 text-amber-500" />
            핵심 파일
          </h3>
          <ul className="space-y-2">
            {keyFiles.map((file) => (
              <li key={file.path} className="rounded-md border p-2 text-sm">
                <p className="font-mono text-xs text-primary">{file.path}</p>
                <p className="mt-1 text-muted-foreground">{file.importance}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="min-h-0 flex-1">
        <h3 className="mb-2 text-sm font-medium">Repository Tree</h3>
        <ScrollArea className="h-[320px] rounded-md border p-3">
          {fileTree.length === 0 ? (
            <p className="text-sm text-muted-foreground">파일 트리가 없습니다.</p>
          ) : (
            fileTree.map((node) => <TreeNode key={node.path} node={node} />)
          )}
        </ScrollArea>
      </div>
    </div>
  );
}
