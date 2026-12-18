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
        {awardsList.map((award) => {
          const description = award.description || `${award.title} by ${award.issuer}.`;
          const index = description.toLowerCase().indexOf(award.issuer.toLowerCase());
          const label = index >= 0 ? description.slice(index, index + award.issuer.length) : award.title;
          return (
          <li key={award.id || award.title} className="text-sm text-foreground/90 leading-relaxed">
            <span className="mr-1.5 inline-flex align-middle">
              <CompanyLogo name={award.issuer} size={16} />
            </span>
            {award.link ? index >= 0 ? <>
              {description.slice(0, index)}
              <a href={award.link} className="text-foreground underline underline-offset-4">{label}</a>
              {description.slice(index + award.issuer.length)}
            </> : <a href={award.link} className="text-foreground underline underline-offset-4">{description}</a> : description}
          </li>
          );
        })}
      </ul>
    </section>
  );
};

export default Awards;
