import { ATTENDED_EXTRA } from "./eventsAttended";
import { ORGANISED_EXTRA } from "./eventsOrganised";

export type EventKind = "attended" | "organised";

export type EventDetail = {
  name: string;
  slug: string;
  kind: EventKind;
  date?: string;
  location?: string;
  role?: string;
  organiser?: string;
  companions?: string;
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
  "Date with Dev", "Devfest Jalandhar 2023", "Devfest Chandigarh 2023", "Devfest Noida 2023", "Model United Nations 2024", "CNCF Chandigarh March 2024 Meetup", "WoW Delhi 2024", "D2D Chandigarh Conf", "GitHub Field Day New Delhi 2024", "IO Dehradun", "Google Cloud Community Days 2024 Chandigarh", "InBM 2024", "Devfest Chandigarh 2024", "BSCon 2024", "Build with AI at CGC University 2025", "E Summit IIT Delhi", "Union Labs Meetup", "Chandigarh Meetup", "IWD: Redefine Possible Noida", "AI Workshop by CNCG Chandigarh", "Founders & Funders", "Aethir Event", "Tech Talk 1.0", "Nova Meetup", "Metamorphosis", "ETH Global Pragma", "AR Workshop", "E-Cell Event", "Water Day", "Conclave on Skill Development for MSME Sector 2025", "DPG Dialogue", "Devfest Noida 2025", "GenAI Hackathon", "Haryana Manufacturing Conclave", "Arise Punjab", "Techsprint Screening", "Techsprint Finale", "Floral Fest", "MUG Chandigarh Meetup", "Tech Talk 2.0", "AI for Atmanirbhar Bharat", "AI for Impact Summit", "Gitinfinity", "Progressive Punjab Summit", "Hack N Win 3.0", "Entrepreneurship Awareness Session", "IOT Convergence", "Builder's Lab Mentorship Session", "Bharat Secure Summit", "TiECon Chandigarh 2026", "IMP Pitch", "IdeaX", "Build with AI Mohali 2026", "Semicon India", "IBW 2026", "Arbiverse", "ETHIndia 2026", "Kast Gold Party", "Baglami Bombay", "Loverpunks Party", "Dev3Pack Career Fair", "Skill and Education Conclave",
];

const ORGANISED_NAMES = [
  "Hacktoberfest Hack Day Chandigarh", "Devcon VIII", "Idea 2 Product Fellowship", "Vibe Coding 0 to 1 Workshop", "EmpowerHer 2.0", "Code at Christmas 2025", "Devfest Chandigarh 2025", "HackAura", "Google Cloud Community Days 2025", "ML Cohort", "Blockmeet", "Bitcoin Pizza Party Ambala", "Hackemon", "Hack Fest Hackathon", "Google Solution Challenge Mohali", "EmpowerHer 2025", "Road to Blockchain", "Code & Connect Chennai", "Code & Connect Bangalore", "Code & Connect Delhi", "Code & Connect Noida", "Road to Devcon", "Starknet Roadshow", "HackArCode Hackathon", "KotlinConf 2024", "Cyber Security Roadmap Seminar, Cyber 101", "Ethical Hacking & Cyber Threat Intelligence Workshop", "Cybersecurity Workshop", "Chandigarh Meetup", "25x Meetups at Letz Connect",
];

// Attended events are detailed in eventsAttended.ts, organised events in eventsOrganised.ts.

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
