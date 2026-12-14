"use client";

import {
  MDXEditor,
  headingsPlugin,
  listsPlugin,
  quotePlugin,
  thematicBreakPlugin,
  linkPlugin,
  tablePlugin,
  codeBlockPlugin,
  codeMirrorPlugin,
  imagePlugin,
  toolbarPlugin,
  markdownShortcutPlugin,
  BlockTypeSelect,
  BoldItalicUnderlineToggles,
  CodeToggle,
  CreateLink,
  InsertCodeBlock,
  InsertImage,
  InsertTable,
  InsertThematicBreak,
  ListsToggle,
  UndoRedo,
  linkDialogPlugin,
  ChangeCodeMirrorLanguage,
  Separator,
  ConditionalContents,
} from "@mdxeditor/editor";

import "@mdxeditor/editor/style.css";
import "./mdxEditor.css";
const languages = {
  js: "JavaScript",
  javascript: "JavaScript",
  ts: "TypeScript",
  typescript: "TypeScript",
  jsx: "JSX",
  tsx: "TSX",
  html: "HTML",
  css: "CSS",
  json: "JSON",
  bash: "Bash",
  shell: "Shell",
  python: "Python",
  java: "Java",
  sql: "SQL",
  yaml: "YAML",
  markdown: "Markdown",
};

interface EditorMainProps {
  markdown: string;
  onChange: (markdown: string) => void;
  placeholder?: string;
}

export default function EditorMain({ markdown, onChange, placeholder }: EditorMainProps) {
  return (
    <MDXEditor
      className="mdx-editor-root"
      placeholder={placeholder}
      markdown={markdown}
      onChange={onChange}
      contentEditableClassName="article-editor-content"
      plugins={[
        headingsPlugin(),
        listsPlugin(),
        quotePlugin(),
        thematicBreakPlugin(),

        linkPlugin(),
        linkDialogPlugin(),

        imagePlugin({
          imageUploadHandler: async (file) => {
            const formData = new FormData();
            formData.set("file", file);
            const response = await fetch("/api/editor-images", {
              method: "POST",
              body: formData,
            });
            const result = await response.json();
            if (!response.ok)
              throw new Error(result.message || "Image upload failed");
            return result.url as string;
          },
        }),
        tablePlugin(),

        codeBlockPlugin({
          defaultCodeBlockLanguage: "js",
        }),

        codeMirrorPlugin({
          codeBlockLanguages: languages,
        }),

        markdownShortcutPlugin(),

        toolbarPlugin({
          toolbarContents: () => (
            <>
              <UndoRedo />
              <Separator />
              <BlockTypeSelect />
              <Separator />
              <BoldItalicUnderlineToggles />
              <CreateLink />
              <ListsToggle options={["bullet", "number"]} />
              <Separator />
              <CodeToggle />
              <InsertCodeBlock />

              <InsertImage />

              <InsertTable />

              <InsertThematicBreak />

              <ConditionalContents
                options={[
                  {
                    when: (editor) => editor?.editorType === "codeblock",
                    contents: () => <ChangeCodeMirrorLanguage />,
                  },
                ]}
              />
            </>
          ),
        }),
      ]}
    />
  );
}
