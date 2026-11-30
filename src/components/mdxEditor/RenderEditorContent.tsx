import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import "./mdxEditor.css";
import "highlight.js/styles/github-dark.css";

interface RenderEditorContentProps {
  content: string;
}

export default function RenderEditorContent({
  content,
}: RenderEditorContentProps) {
  return (
    <div className="editor-content">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeSanitize, rehypeHighlight]}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}