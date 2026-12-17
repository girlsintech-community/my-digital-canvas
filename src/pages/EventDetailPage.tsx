import { ArrowLeft, ArrowRight, Building2, CalendarDays, Clock, ExternalLink, MapPin, MonitorSmartphone, Ticket, UserRound, Users, UsersRound, Youtube } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import { eventsForKind, eventPath, findEvent } from "@/lib/events";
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
  const speaking = event.kind === "speaker";
  const list = eventsForKind(event.kind);
  const index = list.findIndex((e) => e.slug === event.slug);
  const prev = list[index - 1];
  const next = list[index + 1];
  const backTo = speaking ? "/events-speaking" : attended ? "/events-attended" : "/events-organised";
  const facts = [
    { icon: CalendarDays, label: "Date", value: event.date },
    { icon: MapPin, label: "Location", value: event.location },
    { icon: UserRound, label: "My role", value: event.role ?? (speaking ? "Speaker" : attended ? "Attendee" : "Organiser") },
    { icon: Building2, label: "Organised by", value: event.organiser },
    { icon: UsersRound, label: "Attended with", value: event.companions },
    { icon: MonitorSmartphone, label: "Mode", value: event.mode },
    { icon: Clock, label: "Duration", value: event.duration },
    { icon: Ticket, label: "Registrations", value: event.registrations },
    { icon: Users, label: "Audience", value: event.audience },
  ].filter((f) => f.value);
  const chipGroups = [
    { label: "Sponsors", items: event.sponsors },
    { label: "Partners", items: event.partners },
    { label: "Organising team", items: event.team },
  ].filter((g) => g.items && g.items.length > 0);
  const links = [
    ...(event.website ? [{ label: "Event website", url: event.website }] : []),
    ...(event.links ?? []),
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Nav />
      <div className="pt-24 pb-12 px-6 sm:px-10">
        <div className="max-w-3xl mx-auto text-left">
          <Link to={backTo} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
            <ArrowLeft size={16} /> {speaking ? "All speaking appearances" : attended ? "All events attended" : "All events organised"}
          </Link>

          <span className="block text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase mb-3">
            {speaking ? "Speaking appearance" : attended ? "Event attended" : "Event organised"}
          </span>
          <h1 className="font-serif text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1] text-left">{event.name}</h1>

          {event.cover && (
            <img src={event.cover} alt={`${event.name} cover`} className="mt-8 w-full max-h-[460px] object-contain rounded-lg border border-border bg-muted" />
          )}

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
              {event.description ?? (speaking
                ? "I spoke at this event. Read my LinkedIn post below for the original context and reflections."
                : attended
                  ? "I attended this event. Read my LinkedIn post below for the original context and reflections."
                  : "I helped organise this event. Read my LinkedIn post below for the original context and reflections.")}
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

          {event.contributions && event.contributions.length > 0 && (
            <div className="mt-10">
              <h2 className="font-serif text-xl font-semibold mb-3">My contributions</h2>
              <ul className="list-disc list-outside pl-5 space-y-2 text-sm md:text-base text-foreground/90 text-left">
                {event.contributions.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          )}

          {event.people?.map((group) => (
            <div key={group.label} className="mt-10">
              <h2 className="font-serif text-xl font-semibold mb-3">{group.label}</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {group.list.map((person) => (
                  <li key={person.name} className="no-justify border border-border rounded-lg p-4 text-left">
                    {person.link ? (
                      <a href={person.link} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold underline underline-offset-4 hover:text-muted-foreground">
                        {person.name}
                      </a>
                    ) : (
                      <span className="text-sm font-semibold">{person.name}</span>
                    )}
                    {person.title && <p className="text-xs text-muted-foreground mt-1">{person.title}</p>}
                    {person.topic && <p className="text-sm mt-2">{person.topic}</p>}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {event.agenda && event.agenda.length > 0 && (
            <div className="mt-10">
              <h2 className="font-serif text-xl font-semibold mb-3">Agenda</h2>
              <ol className="border border-border rounded-lg divide-y divide-border">
                {event.agenda.map((item, i) => (
                  <li key={i} className="no-justify flex gap-4 p-3 text-sm text-left">
                    {item.time && <span className="w-20 shrink-0 font-medium tabular-nums">{item.time}</span>}
                    <span>{item.title}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {chipGroups.map((group) => (
            <div key={group.label} className="mt-10">
              <h2 className="font-serif text-xl font-semibold mb-3">{group.label}</h2>
              <div className="flex flex-wrap gap-2">
                {group.items!.map((item) => (
                  <span key={item} className="text-xs px-3 py-1.5 rounded-full border border-border">{item}</span>
                ))}
              </div>
            </div>
          ))}

          {event.recordings && event.recordings.length > 0 && (
            <div className="mt-10">
              <h2 className="font-serif text-xl font-semibold mb-3">{event.recordings.length > 1 ? "Recordings" : "Recording"}</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {event.recordings.map((rec) => {
                  const thumb = getYouTubeThumb(rec.url);
                  return (
                    <a key={rec.url} href={rec.url} target="_blank" rel="noopener noreferrer" className="no-justify flex items-center gap-3 border border-border rounded-lg p-3 text-left hover:border-foreground/40 transition-colors">
                      {thumb && <img src={thumb} alt="" className="w-28 shrink-0 aspect-video object-cover rounded-md" loading="lazy" />}
                      <span className="text-sm">
                        <span className="block font-medium leading-snug">{rec.title}</span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground mt-1"><Youtube size={14} /> Watch on YouTube</span>
                      </span>
                    </a>
                  );
                })}
              </div>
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

          {links.length > 0 && (
            <div className="mt-10">
              <h2 className="font-serif text-xl font-semibold mb-3">Links</h2>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {links.map((l) => (
                  <a key={l.url} href={l.url} className="inline-flex items-center gap-2 text-sm underline underline-offset-4 hover:text-muted-foreground">
                    {l.label} <ExternalLink size={14} />
                  </a>
                ))}
              </div>
            </div>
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
