import { ArrowLeft, ArrowRight, CalendarDays, ExternalLink, MapPin, UserRound, Youtube } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import { EVENTS_ATTENDED, EVENTS_ORGANISED, eventPath, findEvent } from "@/lib/events";
import { getYouTubeThumb } from "@/lib/youtube";

const EventDetailPage = () => {
  const { kind, slug } = useParams();
  const event = findEvent(kind, slug);

  if (!event) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Nav />
        <div className="pt-32 pb-24 px-6 sm:px-10 text-center">
          <h1 className="font-serif text-3xl font-semibold">Event not found</h1>
          <p className="text-sm text-muted-foreground mt-3">This event page does not exist.</p>
          <Link to="/community" className="inline-flex items-center gap-2 text-sm underline underline-offset-4 mt-6">
            <ArrowLeft size={16} /> Back to Community
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const attended = event.kind === "attended";
  const list = attended ? EVENTS_ATTENDED : EVENTS_ORGANISED;
  const index = list.findIndex((e) => e.slug === event.slug);
  const prev = list[index - 1];
  const next = list[index + 1];
  const backTo = attended ? "/events-attended" : "/events-organised";
  const facts = [
    { icon: CalendarDays, label: "Date", value: event.date },
    { icon: MapPin, label: "Location", value: event.location },
    { icon: UserRound, label: "My role", value: event.role ?? (attended ? "Attendee" : "Organiser") },
  ].filter((f) => f.value);
  const thumb = event.recording ? getYouTubeThumb(event.recording) : null;

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Nav />
      <div className="pt-24 pb-12 px-6 sm:px-10">
        <div className="max-w-3xl mx-auto text-left">
          <Link to={backTo} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
            <ArrowLeft size={16} /> {attended ? "All events attended" : "All events organised"}
          </Link>

          <span className="block text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase mb-3">
            {attended ? "Event attended" : "Event organised"}
          </span>
          <h1 className="font-serif text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1] text-left">{event.name}</h1>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="border border-border rounded-lg p-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
                  <Icon size={14} /> {label}
                </div>
                <p className="text-sm font-medium mt-1.5 text-left">{value}</p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <h2 className="font-serif text-xl font-semibold mb-3">About the event</h2>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              {event.description ?? "More details about this event will be added here soon."}
            </p>
          </div>

          {event.highlights && event.highlights.length > 0 && (
            <div className="mt-10">
              <h2 className="font-serif text-xl font-semibold mb-3">Highlights</h2>
              <ul className="list-disc list-outside pl-5 space-y-2 text-sm md:text-base text-foreground/90">
                {event.highlights.map((h, i) => (
                  <li key={i} dangerouslySetInnerHTML={{ __html: h }} />
                ))}
              </ul>
            </div>
          )}

          {event.recording && (
            <div className="mt-10">
              <h2 className="font-serif text-xl font-semibold mb-3">Recording</h2>
              <a href={event.recording} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 border border-border rounded-lg p-3 hover:border-foreground/40 transition-colors">
                {thumb && <img src={thumb} alt={`${event.name} recording`} className="w-32 aspect-video object-cover rounded-md" loading="lazy" />}
                <span className="inline-flex items-center gap-2 text-sm"><Youtube size={16} /> Watch on YouTube</span>
              </a>
            </div>
          )}

          {event.images && event.images.length > 0 && (
            <div className="mt-10">
              <h2 className="font-serif text-xl font-semibold mb-3">Gallery</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {event.images.map((src, i) => (
                  <img key={i} src={src} alt={`${event.name} photo ${i + 1}`} className="w-full h-32 sm:h-40 object-cover rounded-lg" loading="lazy" />
                ))}
              </div>
            </div>
          )}

          {event.website && (
            <a href={event.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm underline underline-offset-4 mt-10 hover:text-muted-foreground">
              Learn more <ExternalLink size={14} />
            </a>
          )}

          <div className="flex justify-between gap-4 border-t border-border mt-12 pt-6 text-sm">
            {prev ? (
              <Link to={eventPath(prev)} className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground text-left">
                <ArrowLeft size={14} className="shrink-0" /> {prev.name}
              </Link>
            ) : <span />}
            {next && (
              <Link to={eventPath(next)} className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground text-right ml-auto">
                {next.name} <ArrowRight size={14} className="shrink-0" />
              </Link>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default EventDetailPage;
