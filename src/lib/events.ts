import { ORGANISED_EXTRA } from "./eventsOrganised";

export type EventKind = "attended" | "organised";

export type EventDetail = {
  name: string;
  slug: string;
  kind: EventKind;
  date?: string;
  location?: string;
  role?: string;
  description?: string;
  highlights?: string[];
  website?: string;
  images?: string[];
  cover?: string;
  mode?: string;
  duration?: string;
  audience?: string;
  registrations?: string;
  contributions?: string[];
  agenda?: { time?: string; title: string }[];
  people?: { label: string; list: EventPerson[] }[];
  team?: string[];
  sponsors?: string[];
  partners?: string[];
  recordings?: { title: string; url: string }[];
  links?: { label: string; url: string }[];
};

export type EventPerson = { name: string; title?: string; link?: string; topic?: string };

export type Extra = Omit<EventDetail, "name" | "slug" | "kind">;

export const slugify = (name: string) =>
  name
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const ATTENDED_NAMES = [
  "Date with Dev", "Devfest Jalandhar 2023", "Devfest Chandigarh 2023", "Devfest Noida 2023", "MUN", "CNCF Chandigarh 2023", "WOW Delhi", "D2D Chandigarh Conf", "GitHub Field Day", "IO Dehradun", "GCCD Chandigarh 2024", "InBM 2024", "Devfest 2024", "BSCon", "Build with AI at CGC University", "E Summit IIT Delhi", "Union Labs Meetup", "Chandigarh Meetup", "IWD: Redefine Possible", "AI Workshop", "Founders & Funders", "Aethir Event", "Tech Talk 1.0", "Nova Meetup", "Metamorphosis", "ETH Global Pragma", "AR Workshop", "E-Cell Event", "Water Day", "Conclave on Skill Development for MSME Sector 2025", "DPG Dialogue", "Devfest Noida 2025", "GenAI Hackathon", "Haryana Manufacturing Conclave", "Arise Summit", "Techsprint Screening", "Techsprint Finale", "Floral Fest", "MUG Chandigarh Meetup", "Tech Talk 2.0", "AI for Atmanirbhar Bharat", "AI for Impact Summit", "Gitinfinity", "Progressive Punjab Summit", "Hack N Win 3.0", "Entrepreneurship Awareness Session", "IOT Convergence", "Builder's Lab Mentorship Session", "Bharat Secure Summit", "TiECon Chandigarh 2026", "IMP Pitch", "IdeaX", "Build with AI Mohali 2026",
];

const ORGANISED_NAMES = [
  "Hacktoberfest Hack Day Chandigarh", "Devcon VIII", "Idea 2 Product Fellowship", "Vibe Coding 0 to 1 Workshop", "EmpowerHer 2.0", "Code at Christmas 2025", "Devfest Chandigarh 2025", "HackAura", "Google Cloud Community Days 2025", "ML Cohort", "Blockmeet", "Bitcoin Pizza Party Ambala", "Hackemon", "Hack Fest Hackathon", "Google Solution Challenge Mohali", "EmpowerHer 2025", "Road to Blockchain", "Code & Connect Chennai", "Code & Connect Bangalore", "Code & Connect Delhi", "Code & Connect Noida", "Road to Devcon", "Starknet Roadshow", "HackArCode Hackathon", "KotlinConf 2024", "Cyber Security Roadmap Seminar, Cyber 101", "Ethical Hacking & Cyber Threat Intelligence Workshop", "Cybersecurity Workshop", "Chandigarh Meetup", "25x Meetups at Letz Connect",
];

// Extra detail per attended event, keyed by event name. Organised events are detailed in eventsOrganised.ts.
const ATTENDED_EXTRA: Record<string, Extra> = {
  "Bharat Secure Summit": { description: "A national gathering on cybersecurity, digital infrastructure and India's secure tech roadmap." },
  "TiECon Chandigarh 2026": { date: "2026", location: "Chandigarh", description: "TiE's flagship entrepreneurship conference, where I connected with founders, investors and the regional startup ecosystem." },
  "IMP Pitch": { description: "Innovation Mission Punjab pitch event showcasing early stage startups from across the state." },
  "IdeaX": { description: "An ideation showcase bringing together student innovators and industry mentors." },
  "Build with AI Mohali 2026": { date: "2026", location: "Mohali", description: "Google's Build with AI event, with hands on sessions on Gemini, agentic AI and developer tooling." },
  "Devfest Chandigarh 2023": { date: "2023", location: "Chandigarh", description: "Annual Google Developer Group flagship featuring talks across web, cloud and AI." },
  "GitHub Field Day": { description: "GitHub community gathering with maintainers, campus experts and open source organisers.", website: "https://medium.com/@manik23265/dream-come-true-i-attended-my-first-github-field-day-fb1fac9f9216" },
  "BSCon": { location: "IIT Delhi", description: "Blockchain and Web3 conference at IIT Delhi, where I pitched sponsorships and met builders across India." },
  "ETH Global Pragma": { description: "Ethereum focused builder event with workshops and project showcases." },
};

const build = (names: string[], kind: EventKind, extra: Record<string, Extra>): EventDetail[] =>
  names.map((name) => ({ name, slug: slugify(name), kind, ...extra[name] }));

export const EVENTS_ATTENDED = build(ATTENDED_NAMES, "attended", ATTENDED_EXTRA);
export const EVENTS_ORGANISED = build(ORGANISED_NAMES, "organised", ORGANISED_EXTRA);

export const eventPath = (e: Pick<EventDetail, "kind" | "slug">) => `/events/${e.kind}/${e.slug}`;

export const findEvent = (kind: string | undefined, slug: string | undefined): EventDetail | undefined => {
  const list = kind === "attended" ? EVENTS_ATTENDED : kind === "organised" ? EVENTS_ORGANISED : [];
  return list.find((e) => e.slug === slug);
};

// Year of an event, read from its date or, failing that, from its name.
export const eventYear = (e: Pick<EventDetail, "name" | "date">): string | undefined =>
  (e.date?.match(/20\d{2}/) ?? e.name.match(/20\d{2}/))?.[0];

export const hasDetails = (e: EventDetail) => Boolean(e.description || e.highlights?.length);
