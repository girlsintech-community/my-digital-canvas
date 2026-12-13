import { useSiteContent } from "@/hooks/useSiteContent";
import CompanyLogo from "@/components/CompanyLogo";

const Extracurriculars = () => {
  const content = useSiteContent();
  const extra = content.extracurriculars || { achievements: [], leadershipRoles: [], hackathonsAttended: [] };

  return (
    <section id="extracurriculars" className="mb-8 text-left">
      <div className="border-b border-foreground/30 pb-1 mb-4">
        <h2 className="font-serif text-lg sm:text-xl font-bold tracking-wider uppercase text-foreground">
          Position of Responsibility
        </h2>
      </div>
      <ul className="list-disc list-outside pl-5 space-y-2">
        {extra.leadershipRoles.map((role, index) => (
          <li key={index} className="text-sm text-foreground/90 leading-relaxed">
            <span className="inline-flex items-center gap-1.5">
              <CompanyLogo name={role} size={16} />
              <span>{role}</span>
            </span>
          </li>
        ))}
      </ul>
      {(extra.achievements.length > 0 || extra.hackathonsAttended.length > 0) && (
        <div className="mt-5 space-y-4">
          {extra.achievements.length > 0 && (
            <div>
              <h3 className="font-serif italic font-semibold text-foreground text-sm mb-1">Achievements</h3>
              <ul className="list-disc list-outside pl-5 space-y-1 text-sm text-foreground/90">
                {extra.achievements.map((achievement, index) => <li key={index}>{achievement}</li>)}
              </ul>
            </div>
          )}
          {extra.hackathonsAttended.length > 0 && (
            <div>
              <h3 className="font-serif italic font-semibold text-foreground text-sm mb-1">Hackathons Attended</h3>
              <ul className="list-disc list-outside pl-5 space-y-1 text-sm text-foreground/90">
                {extra.hackathonsAttended.map((hackathon, index) => <li key={index}>{hackathon}</li>)}
              </ul>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default Extracurriculars;
