"use client";

import dynamic from "next/dynamic";

const EditorMain = dynamic(
  () => import("./EditorMain"),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-100 animate-pulse rounded-xl bg-muted" />
    ),
  },
);

interface ContentEditorProps {
  value: string;
  onChange: (markdown: string) => void;
}
export default function ContentEditor({value, onChange} : ContentEditorProps) {
  return <EditorMain  markdown={value} onChange={onChange}/>;
}