import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import SectionHeading from "@/components/sections/SectionHeading";
import { Link } from "react-router-dom";
import { STATS } from "@/lib/stats";

type Project = {
  title: string;
  tag: string;
  year: string;
  description: string;
  stack: string[];
  link?: string;
  linkLabel?: string;
};

const PROJECTS: Project[] = [
  {
    title: "The DevRel Uni Show",
    tag: "Podcast series",
    year: "May — June 2026",
    description: `A custom-produced series featuring ${STATS.showGuests} global developer relations professionals across ${STATS.showCountries} countries, with a dedicated website for the show and its member profiles.`,
    stack: ["Podcast", "Production", "Web"],
    link: "https://thedevrelunishow.vercel.app/",
    linkLabel: "Visit the show website",
  },
  {
    title: "Machine Learning Cohort",
    tag: "Month-long virtual program",
    year: "June — July 2025",
    description: "A global cohort spanning 7+ countries, with 1,100+ applications in 3 days and 400+ ML projects developed through the programme.",
    stack: ["Machine Learning", "Mentorship", "Community"],
    link: "/events/organised/ml-cohort",
    linkLabel: "Explore the cohort",
  },
];

const ProjectsPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <div className="pt-24 pb-12 px-6 sm:px-10">
        <div className="max-w-3xl mx-auto">
          <SectionHeading
            eyebrow="Projects"
            description="Communities and programmes I have built and kept running, with the numbers."
          >
            Selected projects
          </SectionHeading>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {PROJECTS.map((p) => (
              <article
                key={p.title}
                className="group flex flex-col rounded-xl border border-border bg-card/50 p-5 text-left transition-colors hover:border-foreground/40"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="no-justify text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                    {p.tag}
                  </span>
                  <span className="no-justify text-xs text-muted-foreground tabular-nums">{p.year}</span>
                </div>
                <h3 className="no-justify mt-2 font-serif text-lg font-semibold text-foreground">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed">{p.description}</p>
                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="no-justify rounded border border-border px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-muted-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                {p.link && p.link.startsWith("/") && (
                  <Link
                    to={p.link}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:opacity-70 transition-opacity"
                  >
                    {p.linkLabel || "View project"} <ArrowUpRight size={15} />
                  </Link>
                )}
                {p.link && !p.link.startsWith("/") && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:opacity-70 transition-opacity"
                  >
                    {p.linkLabel || "View project"} <ArrowUpRight size={15} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProjectsPage;
