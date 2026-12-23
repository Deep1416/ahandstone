import Link from "next/link";
import type { ArticleBlock } from "@/types";

/** Turns [label](/path) into internal links. */
function Rich({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\(\/[^)]*\))/).map((part, i) => {
    const match = /^\[([^\]]+)\]\((\/[^)]*)\)$/.exec(part);
    return match ? <Link key={i} href={match[2]} className="link">{match[1]}</Link> : part;
  });
}

export const ArticleBody = ({ blocks }: { blocks: ArticleBlock[] }) => (
  <div className="space-y-5 text-[1.15rem] leading-relaxed">
    {blocks.map((b, i) => {
      if (b.type === "h2") return <h2 key={i} className="pt-4 text-3xl sm:text-[2.1rem]">{b.text}</h2>;
      if (b.type === "ul") return <ul key={i} className="list-disc space-y-2 pl-6 marker:text-teal">{b.items.map((t) => <li key={t}><Rich text={t} /></li>)}</ul>;
      if (b.type === "quote") return <blockquote key={i} className="py-4 text-center font-serif text-3xl font-medium leading-snug text-teal">{b.text}</blockquote>;
      return <p key={i}><Rich text={b.text} /></p>;
    })}
  </div>
);
