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
    title: "Girls Leading Tech",
    tag: "Non-profit community",
    year: "2023 — present",
    description: `A non-profit community platform and mentorship programme for girls in tech: ${STATS.gltMembers} members, ${STATS.gltColleges} colleges, ${STATS.gltSessions} sessions.`,
    stack: ["Community", "Programs", "Partnerships"],
    link: "https://girlsleadingtech.com/",
    linkLabel: "Visit girlsleadingtech.com",
  },
  {
    title: "Letz Connect",
    tag: "Student mentorship network",
    year: "2023 — present",
    description: `${STATS.letzMembers} members and ${STATS.letzMeetups} meetups in the first year, connecting students with seniors already working in tech.`,
    stack: ["Events", "Mentorship", "Networking"],
    link: "https://www.letzconnect.xyz/",
    linkLabel: "Visit the community",
  },
  {
    title: "The DevRel Uni Show",
    tag: "Podcast series",
    year: "2025",
    description: `A long form interview series with ${STATS.showGuests} DevRel professionals across ${STATS.showCountries} countries, produced end to end, from guest research and scripting to editing and distribution.`,
    stack: ["Podcast", "Editing", "Distribution"],
    link: "/content#devrel-uni",
    linkLabel: "Watch the episodes",
  },
  {
    title: "CMX Mohali",
    tag: "Community chapter",
    year: "Chapter director",
    description: `A local chapter for community builders: ${STATS.cmxMembers} members and ${STATS.cmxEvents} events, with speakers from Microsoft, Appwrite and Hashnode.`,
    stack: ["Chapter", "Events", "Speakers"],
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
