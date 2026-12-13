import { useSiteContent } from "@/hooks/useSiteContent";

const Skills = () => {
  const content = useSiteContent();
  const skillsData = content.skills || { technical: [], nonTechnical: [], interpersonal: [], tools: [], interests: [] };
  const groups = [
    { label: "Interpersonal", items: skillsData.interpersonal },
    { label: "Technical", items: skillsData.technical },
    { label: "Non-Technical", items: skillsData.nonTechnical },
    { label: "Tools", items: skillsData.tools },
    { label: "Interests", items: skillsData.interests },
  ];

  return (
    <section id="skills" className="mb-8">
      <div className="border-b border-foreground/30 pb-1 mb-4">
        <h2 className="font-serif text-lg sm:text-xl font-bold tracking-wider uppercase text-foreground">
          Skills and Interests
        </h2>
      </div>
      <div className="space-y-3 text-left">
        {groups.map((group) => group.items && group.items.length > 0 && (
          <div key={group.label} className="text-sm">
            <span className="font-bold text-foreground">{group.label}: </span>
            <span className="text-foreground/90">{group.items.join(", ")}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
