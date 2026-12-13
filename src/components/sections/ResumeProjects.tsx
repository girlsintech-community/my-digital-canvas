import { Link } from "react-router-dom";
import { useSiteContent } from "@/hooks/useSiteContent";

const ResumeProjects = () => {
  const content = useSiteContent();
  const projects = content.resumeProjects || [];

  return (
    <section id="resume-projects" className="mb-8">
      <div className="border-b border-foreground/30 pb-1 mb-4">
        <h2 className="font-serif text-lg sm:text-xl font-bold tracking-wider uppercase text-foreground">
          Projects
        </h2>
      </div>
      <div className="space-y-6">
        {projects.map((project) => (
          <article key={project.id} className="text-left">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5">
              <h3 className="font-bold text-foreground text-base sm:text-[1.05rem]">
                {project.website ? (
                  project.website.startsWith("/") ? (
                    <Link to={project.website} className="hover:underline">
                      {project.title}
                    </Link>
                  ) : (
                    <a href={project.website} target="_blank" rel="noopener noreferrer" className="hover:underline">
                      {project.title}
                    </a>
                  )
                ) : (
                  project.title
                )}
                <span className="font-serif italic font-normal text-muted-foreground text-sm"> | {project.category}</span>
              </h3>
              <span className="font-serif italic text-muted-foreground text-sm shrink-0">
                {project.period}
              </span>
            </div>
            <ul className="mt-2 list-disc list-outside pl-5 space-y-1.5 text-sm text-foreground/90 leading-relaxed">
              {project.bullets.map((bullet, index) => (
                <li key={index}>{bullet}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ResumeProjects;
