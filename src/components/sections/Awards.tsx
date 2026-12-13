import { useSiteContent } from "@/hooks/useSiteContent";
import CompanyLogo from "@/components/CompanyLogo";

const Awards = () => {
  const content = useSiteContent();
  const awardsList = content.awards || [];

  return (
    <section id="awards" className="mb-8 text-left">
      <div className="border-b border-foreground/30 pb-1 mb-4">
        <h2 className="font-serif text-lg sm:text-xl font-bold tracking-wider uppercase text-foreground">
          Awards and Honors
        </h2>
      </div>
      <ul className="list-disc list-outside pl-5 space-y-2">
        {awardsList.map((award) => (
          <li key={award.id || award.title} className="text-sm text-foreground/90 leading-relaxed">
            <span className="mr-1.5 inline-flex align-middle">
              <CompanyLogo name={award.issuer} size={16} />
            </span>
            <span>{award.description || `${award.title} by ${award.issuer}.`}</span>{" "}
            {award.link && (
              <a href={award.link} target="_blank" rel="noopener noreferrer" className="text-muted-foreground underline underline-offset-4 hover:text-foreground">
                {award.issuer}
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Awards;
