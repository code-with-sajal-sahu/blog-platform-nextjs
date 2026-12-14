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
  placeholder?: string;
}
export default function ContentEditor({value, onChange, placeholder} : ContentEditorProps) {
  return <EditorMain  markdown={value} onChange={onChange} placeholder={placeholder}/>;
}