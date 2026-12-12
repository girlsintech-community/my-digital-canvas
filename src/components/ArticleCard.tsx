import { ArrowUpRight } from "lucide-react";
import { ARTICLE_COVERS } from "@/lib/articleCovers";

const PLATFORM_MARK: Record<string, string> = {
  Medium: "M",
  Hashnode: "H",
  LinkedIn: "in",
  "X (Twitter)": "𝕏",
};

const ArticleCard = ({ title, link, platform }: { title: string; link: string; platform: string }) => {
  const cover = ARTICLE_COVERS[link];
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card text-left transition-colors hover:border-foreground/40"
    >
      <div className="relative aspect-video overflow-hidden bg-muted">
        {cover ? (
          <img src={cover} alt={`${title} cover`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div aria-hidden="true" className="grid h-full w-full place-items-center text-5xl font-semibold text-foreground/30">
            {PLATFORM_MARK[platform] ?? "·"}
          </div>
        )}
        <span className="absolute left-3 top-3 rounded bg-background/90 px-2 py-1 text-xs font-semibold text-foreground">{platform}</span>
      </div>
      <div className="flex flex-1 items-start justify-between gap-3 p-4">
        <h3 className="no-justify font-semibold leading-snug text-foreground">{title}</h3>
        <ArrowUpRight size={18} className="mt-0.5 shrink-0 text-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
    </a>
  );
};

export default ArticleCard;
