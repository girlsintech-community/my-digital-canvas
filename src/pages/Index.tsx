import { useLayoutEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  GraduationCap,
  Mic,
  UsersRound,
  ChevronDown,
  FileText,
  Headphones,
} from "lucide-react";
import HomeHeader, { Sunburst } from "@/components/home/HomeHeader";
import PhotoStack from "@/components/home/PhotoStack";
import { FOOTER_SOCIALS } from "@/lib/socials";
import Footer from "@/components/sections/Footer";
import CompanyLogo from "@/components/CompanyLogo";
import { useSiteContent } from "@/hooks/useSiteContent";
import { STATS } from "@/lib/stats";
import { EVENTS_ATTENDED, EVENTS_ORGANISED, eventPath } from "@/lib/events";
import { PODCASTS } from "@/lib/podcasts";
import gathering from "@/assets/community/community-14.webp";
import life from "@/assets/community/community-26.webp";
import "./home.css";

const metrics = [
  { icon: UsersRound, value: STATS.gltMembers, label: "Community members", to: "/community" },
  { icon: GraduationCap, value: STATS.gltColleges, label: "Colleges reached", to: "/impact" },
  { icon: CalendarDays, value: STATS.eventsHosted, label: "Events hosted", to: "/events-organised" },
  { icon: Mic, value: STATS.podcastsHosted, label: "Podcasts hosted", to: "/content#podcasts" },
];

const projects = [
  {
    title: "Girls Leading Tech",
    role: "Community Lead",
    to: "/community",
    copy: `I grew a five-person WhatsApp group into a network for women in tech across ${STATS.gltStates} Indian states.`,
  },
  {
    title: "CMX Mohali",
    role: "Chapter Director",
    to: "/community#cmx",
    copy: `I brought together ${STATS.cmxMembers} community builders and hosted ${STATS.cmxEvents} events with guests from Microsoft, Appwrite and Hashnode.`,
  },
  {
    title: "The DevRel Uni Show",
    role: "Podcast Host",
    to: "/content#devrel-uni",
    copy: `I interviewed ${STATS.showGuests} people in developer relations across ${STATS.showCountries} countries about their paths into the field.`,
  },
];

const highlights = [
  EVENTS_ORGANISED.find((e) => e.name === "Devcon VIII"),
  EVENTS_ORGANISED.find((e) => e.name === "Hacktoberfest Hack Day Chandigarh"),
  EVENTS_ATTENDED.find((e) => e.name === "InBM 2024"),
].filter((e) => !!e);

function Heading({ title, to, link }: { title: string; to: string; link: string }) {
  return (
    <div className="home-heading">
      <h2>
        <Sunburst />
        {title}
      </h2>
      <Link to={to}>
        {link} <ArrowUpRight size={17} />
      </Link>
    </div>
  );
}

function Introduction() {
  return (
    <>
      <section className="intro" id="about">
        <div className="intro-copy">
          <div className="availability">
            <span />
            Open to work
          </div>
          <h1>
            Hey, I’m{" "}
            <em>
              Manik
              <svg aria-hidden="true" viewBox="0 0 256 19" preserveAspectRatio="none">
                <path
                  d="M3 16Q101 -5 252 8Q128 6 52 17"
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="3"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </svg>
            </em>
            .
          </h1>
          <p className="roles">
            Community Builder, Developer Relations <br className="hidden lg:block" />
            &amp; Content Creator
          </p>
          <p className="bio">
            I bring developers together through communities, events and conversations. Based in {STATS.city},
            India.
          </p>
          <div className="home-actions">
            <Link to="/#work" className="home-button solid">
              Explore my work <ArrowDown size={17} />
            </Link>
            <Link to="/resume" className="home-button">
              <FileText size={17} /> Resume
            </Link>
          </div>
          <div className="intro-socials">
            {["LinkedIn", "X", "GitHub", "YouTube", "Instagram"].map((name) => {
              const social = FOOTER_SOCIALS.find((s) => s.label === name);
              return (
                social && (
                  <a key={name} href={social.href} aria-label={name} target="_blank" rel="noreferrer">
                    <social.icon size={20} />
                  </a>
                )
              );
            })}
          </div>
        </div>
        <PhotoStack />
      </section>
      <div className="metrics" id="impact">
        {metrics.map(({ icon: Icon, label, value, to }) => (
          <Link key={label} to={to}>
            <Icon size={32} strokeWidth={1.7} aria-hidden="true" />
            <span>
              <strong>{value}</strong>
              {label}
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}

function Index() {
  const { hash, key } = useLocation();
  const { work, articlesWritten, testimonials } = useSiteContent();
  useLayoutEffect(() => {
    const target = document.getElementById(hash.slice(1));
    if (target)
      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [hash, key]);

  // Several detail routes share this document and otherwise inherit the homepage scroll position.
  useLayoutEffect(() => () => window.scrollTo({ top: 0, behavior: "instant" }), []);

  return (
    <div className="portfolio-home no-justify">
      <HomeHeader />
      <main className="home-wrap">
        <Introduction />
        <section id="work" className="home-block">
          <Heading title="Selected work" link="All projects" to="/projects" />
          <div id="whatido" className="project-grid">
            {projects.map(({ title, copy, role, to }, i) => (
              <Link key={title} id={i === 0 ? "community" : undefined} to={to}>
                <div className="flex items-center justify-between">
                  <CompanyLogo name={title} size={52} />
                  <ArrowUpRight />
                </div>
                <h3>{title}</h3>
                <span>{role}</span>
                <p>{copy}</p>
              </Link>
            ))}
          </div>
        </section>
        <section className="home-block" id="experience">
          <Heading title="Experience" link="My story" to="/about" />
          {work.map((job) => (
            <details key={job.id}>
              <summary>
                <CompanyLogo name={job.company} size={40} />
                <h3>{job.company}</h3>
                <span>{job.role}</span>
                <span>{job.period}</span>
                <ChevronDown size={18} />
              </summary>
              <ul>
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </details>
          ))}
        </section>
        <section className="home-block" id="featured-events">
          <Heading title="Event highlights" link="All events" to="/events-organised?category=all" />
          <div className="home-split">
            <div className="event-photo">
              <img src={gathering} alt="Group photo at GitHub Field Day" loading="lazy" />
            </div>
            <div>
              {highlights.map((event) => (
                <Link className="home-row" key={event.slug} to={eventPath(event)}>
                  <div>
                    <span>
                      {event.kind === "attended"
                        ? "Attended"
                        : event.name === "Devcon VIII"
                          ? "Volunteer Lead"
                          : "Organised"}{" "}
                      · {event.date?.split(",")[0]}
                    </span>
                    <h3>{event.name === "InBM 2024" ? "India Blockchain Month" : event.name}</h3>
                  </div>
                  <ArrowUpRight />
                </Link>
              ))}
              <div className="event-links">
                <Link to="/events-organised">Organised</Link>
                <Link to="/events-attended">Attended</Link>
                <Link to="/events-speaking">Speaking</Link>
              </div>
            </div>
          </div>
        </section>
        <section className="home-block" id="featured-podcasts">
          <Heading title="From the diaries" link="All content" to="/content" />
          <div className="home-split">
            <div>
              {articlesWritten.slice(0, 2).map((article) => (
                <a className="home-row" key={article.id} href={article.link} target="_blank" rel="noreferrer">
                  <div>
                    <span>
                      <FileText size={15} /> {article.platform}
                    </span>
                    <h3>{article.title}</h3>
                  </div>
                  <ArrowUpRight />
                </a>
              ))}
              {PODCASTS.slice(0, 2).map((episode) => (
                <a
                  className="home-row"
                  key={episode.youtube}
                  href={episode.youtube}
                  target="_blank"
                  rel="noreferrer"
                >
                  <div>
                    <span>
                      <Headphones size={15} /> Podcast with {episode.guest}
                    </span>
                    <h3>{episode.title}</h3>
                  </div>
                  <ArrowUpRight />
                </a>
              ))}
              <Link className="more" to="/content#podcasts">
                All podcasts <ArrowUpRight size={17} />
              </Link>
            </div>
            <Link to="/diary" className="life">
              <img src={life} alt="Friends gathered around a café table" loading="lazy" />
              <span>
                Life off the clock <ArrowUpRight />
              </span>
            </Link>
          </div>
        </section>
        {testimonials.length > 0 && (
          <section className="home-block" id="testimonials">
            <Heading title="Kind words" link="Wall of love" to="/wall-of-love" />
            <div className="home-split">
              {testimonials.slice(0, 2).map((t) => (
                <blockquote key={t.id}>
                  “{t.text}”
                  <cite>
                    {t.person} · {t.role}
                  </cite>
                </blockquote>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default Index;
