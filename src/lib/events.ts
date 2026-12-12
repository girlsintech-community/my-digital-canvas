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
  recording?: string;
  images?: string[];
};

type Extra = Omit<EventDetail, "name" | "slug" | "kind">;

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
  "Hacktoberfest Hack Day Chandigarh", "Cybersecurity Workshop (2023)", "Ethical Hacking Workshop", "Cyber Security Roadmap", "Road to Blockchain", "Kotlin Conf", "EmpowerHer", "ML Cohort", "Hack Aura", "Code at Christmas", "EmpowerHer 2.0", "Blockmeet", "Hack Fest", "Google Solution Challenge", "Road to Devcon", "Code & Connect Noida", "Code & Connect Delhi", "Code & Connect Chennai", "Code & Connect Bangalore", "Hackemon", "Starknet Roadshow", "Bitcoin Pizza Party", "HackArCode", "Chandigarh Meetup", "GCCD 2025", "Devfest Chandigarh 2025", "25x Meetups at Letz Connect", "Vibe Coding 0 to 1 Workshop", "I2P Fellowship",
];

// Extra detail per event, keyed by event name. Add date, location, role, highlights, website or images here.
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

const ORGANISED_EXTRA: Record<string, Extra> = {
  "Hacktoberfest Hack Day Chandigarh": {
    location: "Innovation Mission Punjab",
    description: "An 8 hour in person hackathon, officially supported by MLH.",
    website: "https://hackdaychandigarh.xyz/",
    highlights: [
      "<strong>160+ Registrations</strong>, <strong>40+ Hackers</strong>, 8 hour IRL hackathon.",
      "<strong>Sponsors:</strong> Redbull, DigitalOcean, Render, Girls Leading Tech, Cipher Schools, CometAI, Thinking Machine, .XYZ.",
      "<strong>Media Partner:</strong> Unmute.",
    ],
  },
  "ML Cohort": {
    role: "Organiser, Girls Leading Tech",
    description: "A month long initiative to educate and provide mentorship to girls in AI.",
    highlights: [
      "Over <strong>1,100 applications</strong> from 7+ countries, and 600+ mentees joined.",
      "Around 400 projects created through daily challenges and project spotlights.",
      "8 mentors and 11 exclusive mentorship sessions.",
    ],
  },
  "Hack Aura": {
    role: "Organiser, Girls Leading Tech",
    description: "A 24 hour virtual hackathon powered by 14 sponsors and supported by 45+ community partners.",
    highlights: [
      "<strong>1,700+ hackers</strong> and 150+ projects across 3 tracks: AI, Web3 and Open Innovation.",
      "20 podcasts, 4 quizzes, 3 workshops and 1 gaming activity in a 24 hour livestream.",
    ],
  },
  "EmpowerHer": {
    description: "A flagship event run in collaboration with Girls Leading Tech.",
    highlights: ["<strong>330+ registrations</strong>, one of the highest among CMX chapters."],
  },
  "Google Solution Challenge": {
    location: "Chandigarh",
    description: "Google Solution Challenge Bootcamp, Chandigarh Edition, which I organised and coordinated.",
    highlights: ["Hosted <strong>400+ students from 30+ colleges</strong>.", "Ensured a smooth experience for speakers and overall event management."],
  },
  "Road to Devcon": {
    location: "Chandigarh University",
    description: "Led end to end planning and execution of Road to Devcon at Chandigarh University.",
    highlights: ["<strong>110+ registrations</strong> and 70+ attendees."],
  },
  "Hackemon": {
    description: "A 36 hour Pokémon themed hackathon, where I spearheaded sponsorship efforts.",
    highlights: ["Collaborated with 14 co-organisers and led 9 volunteers."],
  },
  "Starknet Roadshow": {
    location: "Antier Solutions",
    description: "Starknet India Roadshow, a 2 day in person event hosted at Antier Solutions.",
  },
  "Code & Connect Noida": { location: "Noida", description: "Led outreach and sponsorship for the Code & Connect meetup, managing a 10 member volunteer team." },
  "Code & Connect Delhi": { location: "Delhi", description: "Led outreach and sponsorship for the Code & Connect meetup, managing a 10 member volunteer team." },
  "Vibe Coding 0 to 1 Workshop": {
    description: "A hands on vibe coding workshop with Vrijraj Singh.",
    recording: "https://youtu.be/zzBp4GQLgFc?si=-VIwU3Oe0RxtEWLF",
  },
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
