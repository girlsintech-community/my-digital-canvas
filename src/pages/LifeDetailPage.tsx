import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import { LIFE_SECTIONS } from "@/components/LifeSections";
import NotFound from "./NotFound";

const LifeDetailPage = () => {
  const { slug } = useParams();
  const section = LIFE_SECTIONS.find((item) => item.slug === slug);
  if (!section) return <NotFound />;
  const Icon = section.icon;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main className="pt-28 pb-20 px-6 sm:px-10">
        <div className="max-w-3xl mx-auto no-justify">
          <Link to="/diary" className="inline-flex items-center gap-2 text-sm hover:underline underline-offset-4">
            <ArrowLeft size={16} /> Back to Life
          </Link>
          <div className="mt-8 border-b border-border pb-8 text-center">
            <Icon size={28} className="mx-auto mb-4" />
            <p className="text-xs uppercase tracking-[0.2em] mb-3">Off the clock</p>
            <h1 className="text-3xl sm:text-4xl font-semibold">{section.title}</h1>
            <p className="mt-4 text-sm sm:text-base">{section.description}</p>
          </div>
          <div className="mt-8 border border-border rounded-xl p-6 sm:p-8 bg-card">
            {section.content}
          </div>
          <nav aria-label="More Life pages" className="mt-10 flex flex-wrap justify-center gap-3">
            {LIFE_SECTIONS.filter((item) => item.slug !== slug).map((item) => (
              <Link key={item.slug} to={`/diary/${item.slug}`} className="border border-border rounded-full px-4 py-2 text-xs hover:bg-muted transition-colors">
                {item.title}
              </Link>
            ))}
          </nav>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default LifeDetailPage;