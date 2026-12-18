import { Link } from "react-router-dom";
import { ArrowUpRight, CalendarDays, Play } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { EVENTS_ATTENDED, EVENTS_ORGANISED, eventPath } from "@/lib/events";
import { PODCASTS } from "@/lib/podcasts";
import { getYouTubeThumb } from "@/lib/youtube";
import ethereumLogo from "@/assets/ethereum-foundation.jpg.asset.json";

const featuredEvents = [
  EVENTS_ORGANISED.find((event) => event.name === "Devcon VIII"),
  EVENTS_ORGANISED.find((event) => event.name === "Hacktoberfest Hack Day Chandigarh"),
  EVENTS_ATTENDED.find((event) => event.name === "InBM 2024"),
].filter(Boolean);
const featuredPodcasts = ["Saurav Jain", "Lakshit Pant", "Haimantika Mitra", "Aditya Oberai"]
  .map((guest) => PODCASTS.find((podcast) => podcast.guest === guest)).filter(Boolean);

const FeaturedContent = () => <>
  <section id="featured-events" className="py-16 md:py-20 px-6 sm:px-10 border-t border-border">
    <div className="max-w-3xl mx-auto">
      <SectionHeading className="no-justify" eyebrow="In the room" description="A few memorable events I helped lead, organised or attended.">Featured Events</SectionHeading>
      <div className="grid gap-4 sm:grid-cols-3">
        {featuredEvents.map((event) => <Link key={event.slug} to={eventPath(event)} className="group overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
          <div className="aspect-video border-b border-border bg-muted flex items-center justify-center overflow-hidden">
            {event.cover ? <img src={event.cover} alt={event.name} loading="lazy" className="w-full h-full object-cover" /> : event.name === "Devcon VIII" ? <img src={ethereumLogo.url} alt="Ethereum Foundation" loading="lazy" className="h-16 w-16 rounded-lg object-cover" /> : <CalendarDays size={36} aria-hidden="true" />}
          </div>
          <div className="p-4 text-left no-justify">
            <p className="text-xs text-foreground mb-2">{event.kind === "attended" ? "Attended" : event.name === "Devcon VIII" ? "Volunteer Lead" : "Organised"}</p>
            <h3 className="text-base font-semibold leading-snug">{event.name === "InBM 2024" ? "India Blockchain Month (InBM)" : event.name}</h3>
            <p className="text-xs mt-3 leading-relaxed">{event.date}</p>
            <p className="text-xs mt-1">{event.location}</p>
            <span className="inline-flex items-center gap-1 text-xs font-medium mt-4">Explore event <ArrowUpRight size={14} /></span>
          </div>
        </Link>)}
      </div>
      <div className="mt-8 text-center"><Link to="/events-organised?category=all" className="text-sm underline underline-offset-4">See All Events</Link></div>
    </div>
  </section>
  <section id="featured-podcasts" className="py-16 md:py-20 px-6 sm:px-10 border-t border-border">
    <div className="max-w-3xl mx-auto">
      <SectionHeading className="no-justify" eyebrow="Conversations that matter" description="On community building, developer relations and the people behind the work.">Featured Podcasts</SectionHeading>
      <div className="grid gap-5 sm:grid-cols-2">
        {featuredPodcasts.map((podcast) => <article key={podcast.youtube} className="rounded-xl border border-border bg-card overflow-hidden text-left no-justify">
          <a href={podcast.youtube} aria-label={`Watch podcast with ${podcast.guest}`} className="relative block aspect-video bg-muted overflow-hidden">
            <img src={getYouTubeThumb(podcast.youtube)} alt={`${podcast.title} thumbnail`} loading="lazy" className="w-full h-full object-cover" />
            <span className="absolute bottom-3 right-3 rounded-full bg-background text-foreground p-2 border border-border"><Play size={16} aria-hidden="true" /></span>
          </a>
          <div className="p-5">
            <h3 className="font-semibold text-base leading-snug"><a href={podcast.youtube} className="hover:underline">{podcast.title}</a></h3>
            <p className="mt-3 text-sm">with <a href={podcast.guestLinkedIn} className="underline underline-offset-4">{podcast.guest}</a></p>
            <p className="mt-1 text-xs leading-relaxed">{podcast.guestRole}</p>
          </div>
        </article>)}
      </div>
      <div className="mt-8 text-center"><Link to="/content#podcasts" className="text-sm underline underline-offset-4">See All Podcasts</Link></div>
    </div>
  </section>
</>;

export default FeaturedContent;