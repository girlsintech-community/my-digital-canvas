import { useSiteContent } from "@/hooks/useSiteContent";
import CompanyLogo from "@/components/CompanyLogo";

const Certifications = () => {
  const content = useSiteContent();
  const certCategories = content.certifications || [];

  return (
    <section id="certifications" className="mb-8 text-left">
      <div className="border-b border-foreground/30 pb-1 mb-4">
        <h2 className="font-serif text-lg sm:text-xl font-bold tracking-wider uppercase text-foreground">
          Certifications
        </h2>
      </div>
      <div className="space-y-4">
        {certCategories.map((category) => (
          <div key={category.id || category.category}>
            {certCategories.length > 1 && (
              <h3 className="font-serif italic font-semibold text-foreground text-sm mb-1">{category.category}</h3>
            )}
            <ul className="space-y-2">
              {category.items.map((item) => (
                <li key={item.name} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 text-sm leading-relaxed">
                  <span className="inline-flex items-center gap-1.5 text-foreground/90">
                    <CompanyLogo name={item.name} size={16} />
                    {item.link ? (
                      <a href={item.link} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-muted-foreground transition-colors">
                        {item.name}
                      </a>
                    ) : (
                      <span>{item.name}</span>
                    )}
                  </span>
                  {item.date && <span className="font-serif italic text-muted-foreground shrink-0">{item.date}</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
