import ReactMarkdown from "react-markdown";
import rehypeSanitize from "rehype-sanitize";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";

export function Markdown({
  content,
  tone = "dark",
  className,
}: {
  content: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "text-sm leading-relaxed [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-10 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:tracking-[-0.02em] [&_h3]:mt-7 [&_h3]:font-serif [&_h3]:text-xl [&_li]:mt-2 [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mt-4 [&_strong]:font-semibold [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-5 first:[&_p]:mt-0",
        tone === "dark"
          ? "text-navy/70 [&_a]:text-gold-deep [&_h2]:text-navy [&_h3]:text-navy [&_strong]:text-navy"
          : "text-ivory/60 [&_a]:text-gold [&_h2]:text-ivory [&_h3]:text-ivory [&_strong]:text-ivory",
        className,
      )}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSanitize]}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
