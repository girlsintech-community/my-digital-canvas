import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import SectionHeading from "@/components/sections/SectionHeading";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { LIFE_SECTIONS } from "@/components/LifeSections";

const DiaryPage = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Nav />
    <main className="pt-24 pb-20 px-6 sm:px-10">
      <div className="max-w-3xl mx-auto">
        <SectionHeading>Off the clock</SectionHeading>
        <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
          A personal corner of the internet — a living document of interests, travels, tools, and the little things that make life meaningful.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {LIFE_SECTIONS.map((s) => {
            const Icon = s.icon;
            return (
              <Link
                to={`/diary/${s.slug}`}
                key={s.title}
                className="group no-justify border border-border rounded-xl p-6 bg-card hover:bg-muted transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Icon size={20} className="text-primary" />
                  <h3 className="font-serif text-lg font-semibold text-foreground">{s.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-xs font-medium">Explore <ArrowUpRight size={14} /></span>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
    <Footer />
    <ScrollToTop />
  </div>
);

export default DiaryPage;
