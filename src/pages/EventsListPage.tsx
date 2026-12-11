import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import SectionHeading from "@/components/sections/SectionHeading";
import { EVENTS_ATTENDED, EVENTS_ORGANISED, eventPath, hasDetails, type EventKind } from "@/lib/events";

const COPY: Record<EventKind, { title: string; description: string }> = {
  attended: {
    title: "Events Attended",
    description: "Conferences, summits, meetups and hackathons I have attended over the years. Open any event to read more about it.",
  },
  organised: {
    title: "Events Organised",
    description: "Hackathons, workshops, meetups and programs I have organised. Open any event to read more about it.",
  },
};

const EventsListPage = ({ kind = "attended" }: { kind?: EventKind }) => {
  const all = kind === "attended" ? EVENTS_ATTENDED : EVENTS_ORGANISED;
  const featured = all.filter(hasDetails);
  const rest = all.filter((e) => !hasDetails(e));
  const copy = COPY[kind];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <div className="pt-24 pb-12 px-6 sm:px-10">
        <div className="max-w-3xl mx-auto">
          <Link to="/community" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
            <ArrowLeft size={16} /> Back to Community
          </Link>

          <SectionHeading eyebrow={`${all.length} events`} description={copy.description}>{copy.title}</SectionHeading>

          <div className="space-y-4">
            {featured.map((e) => (
              <Link key={e.slug} to={eventPath(e)} className="group block border border-border rounded-lg p-5 hover:border-foreground/40 transition-colors text-left">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-serif text-lg font-semibold text-foreground text-left">{e.name}</h3>
                  <ArrowRight size={16} className="shrink-0 text-muted-foreground group-hover:text-foreground transition-colors" />
                </div>
                {(e.date || e.location) && (
                  <p className="text-xs text-muted-foreground mt-1">{[e.date, e.location].filter(Boolean).join(" · ")}</p>
                )}
                {e.description && <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{e.description}</p>}
              </Link>
            ))}
          </div>

          {rest.length > 0 && (
            <div className="mt-12">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4 text-left">More Events</h3>
              <div className="flex flex-wrap gap-2">
                {rest.map((e) => (
                  <Link key={e.slug} to={eventPath(e)} className="text-xs px-3 py-1.5 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-colors">
                    {e.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default EventsListPage;
