import { ArrowLeft, ChevronDown } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import { EVENTS_ATTENDED, EVENTS_ORGANISED, EVENTS_SPEAKING, eventsForKind, eventPath, eventYear, hasDetails, type EventDetail, type EventKind } from "@/lib/events";

type Category = "all" | EventKind;

const CATEGORY_LABEL: Record<Category, string> = { all: "All", attended: "Attended", organised: "Organised", speaker: "Speaker" };
const OTHER = "other";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter((w) => /[a-z0-9]/i.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

const summary = (e: EventDetail) =>
  e.description || [e.role, e.date, e.location].filter(Boolean).join(" · ") || "Open to read more about this event.";

const EventsListPage = ({ kind = "attended" }: { kind?: EventKind }) => {
  const [params, setParams] = useSearchParams();
  const rawCategory = params.get("category");
  const category: Category = rawCategory === "all" || rawCategory === "attended" || rawCategory === "organised" || rawCategory === "speaker" ? rawCategory : kind;
  const year = params.get("year") ?? "all";

  const setParam = (key: string, value: string) =>
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set(key, value);
      return next;
    }, { replace: true });

  const pool =
    category === "all" ? [...EVENTS_ORGANISED, ...EVENTS_ATTENDED, ...EVENTS_SPEAKING] : eventsForKind(category);

  const counts = new Map<string, number>();
  pool.forEach((e) => {
    const y = eventYear(e) ?? OTHER;
    counts.set(y, (counts.get(y) ?? 0) + 1);
  });
  const years = [...counts.keys()].filter((y) => y !== OTHER).sort((a, b) => Number(b) - Number(a));
  const yearOptions = [
    { value: "all", label: "All years", count: pool.length },
    ...years.map((y) => ({ value: y, label: y, count: counts.get(y) ?? 0 })),
    ...(counts.has(OTHER) ? [{ value: OTHER, label: "Other", count: counts.get(OTHER) ?? 0 }] : []),
  ];
  const activeYear = yearOptions.some((o) => o.value === year) ? year : "all";

  const visible = pool
    .filter((e) => activeYear === "all" || (eventYear(e) ?? OTHER) === activeYear)
    .sort((a, b) => Number(hasDetails(b)) - Number(hasDetails(a)));

  const heading =
    activeYear === "all" || activeYear === OTHER
      ? `${visible.length} events`
      : `${visible.length} ${visible.length === 1 ? "event" : "events"} in ${activeYear}`;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <div className="pt-24 pb-12 px-6 sm:px-10">
        <div className="max-w-3xl mx-auto">
          <Link to="/community" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
            <ArrowLeft size={16} /> Back to Community
          </Link>

          <div className="grid gap-8 md:grid-cols-[180px_1fr]">
            <aside className="md:sticky md:top-24 md:self-start text-left">
              <p className="no-justify text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Category</p>
              <div className="relative">
                <select
                  value={category}
                  onChange={(e) => setParam("category", e.target.value)}
                  aria-label="Event category"
                  className="w-full appearance-none rounded-lg border border-border bg-background px-4 py-3 pr-10 text-sm text-foreground cursor-pointer focus:outline-none focus:ring-1 focus:ring-ring"
                >
                  {(Object.keys(CATEGORY_LABEL) as Category[]).map((c) => (
                    <option key={c} value={c} className="bg-background text-foreground">
                      {CATEGORY_LABEL[c]}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-foreground" />
              </div>

              <p className="no-justify text-xs font-semibold uppercase tracking-wider text-muted-foreground mt-6 mb-2">Years</p>
              <div className="flex gap-2 overflow-x-auto md:flex-col md:gap-1 md:overflow-visible">
                {yearOptions.map((o) => (
                  <button
                    key={o.value}
                    onClick={() => setParam("year", o.value)}
                    aria-pressed={activeYear === o.value}
                    className={`flex shrink-0 items-center justify-between gap-3 rounded-lg px-4 py-2 text-sm transition-colors ${
                      activeYear === o.value ? "bg-foreground text-background font-semibold" : "text-foreground hover:bg-muted"
                    }`}
                  >
                    <span>{o.label}</span>
                    <span className="text-xs tabular-nums">{o.count}</span>
                  </button>
                ))}
              </div>
            </aside>

            <div>
              <h1 className="text-xl font-semibold text-foreground text-left mb-5">{heading}</h1>
              <div className="grid gap-4 sm:grid-cols-2">
                {visible.map((e) => (
                  <Link
                    key={`${e.kind}-${e.slug}`}
                    to={eventPath(e)}
                    className="group relative flex flex-col rounded-lg border border-border bg-card text-left transition-colors hover:border-foreground/40"
                  >
                    <span className="absolute -top-2 -right-2 z-10 rounded-md bg-foreground px-2 py-0.5 text-[11px] font-medium text-background">
                      {CATEGORY_LABEL[e.kind]}
                    </span>
                    <div className="aspect-[16/9] overflow-hidden rounded-t-lg bg-muted">
                      {e.cover ?? e.images?.[0] ? (
                        <img src={e.cover ?? e.images[0]} alt={e.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      ) : (
                        <div aria-hidden="true" className="grid h-full w-full place-items-center text-4xl font-semibold text-foreground/25">
                          {initials(e.name)}
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="no-justify text-base font-medium leading-snug text-foreground">{e.name}</h3>
                      <p className="no-justify mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">{summary(e)}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default EventsListPage;
