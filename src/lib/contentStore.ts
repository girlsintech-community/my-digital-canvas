import { STATS } from "./stats";
import resumeAsset from "@/assets/resume_manik.pdf.asset.json";

export interface WorkItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  website: string;
  bullets: string[];
}

export interface ResumeProject {
  id: string;
  title: string;
  category: string;
  period: string;
  website?: string;
  bullets: string[];
}

export interface ImpactItem {
  id: string;
  metric: string;
  title: string;
  description: string;
  category: string;
}

export interface TestimonialItem {
  id: string;
  person: string;
  role: string;
  text: string;
  linkedin?: string;
  date?: string;
  relation?: string;
}

export interface EventItem {
  id: string;
  title: string;
  type: "organised" | "hosted" | "attended";
  date: string;
  location?: string;
  attendees?: string;
  link?: string;
}

export interface SessionItem {
  id: string;
  title: string;
  type: "organised" | "hosted" | "speaker";
  link: string;
  speakerName: string;
  speakerRole: string;
  speakerLinkedin?: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  platform: string;
  link: string;
  category?: string;
}

export interface WhatIDoCard {
  id: string;
  title: string;
  description: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  program: string;
  period: string;
  location?: string;
  link?: string;
  bullets?: string[];
}

export interface AwardItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  link?: string;
}

export interface CertCategory {
  id: string;
  category: string;
  items: { name: string; link?: string; date?: string }[];
}

export interface SiteContent {
  hero: {
    name: string;
    tagline: string;
    bioParagraph1: string;
    bioParagraph2: string;
    location: string;
    milestones: string[];
    roles: string[];
  };
  about: {
    eyebrow: string;
    heading: string;
    description: string;
    paragraphs: string[];
    detailedBio: string[];
    recognitions: string[];
  };
  whatIDo: WhatIDoCard[];
  work: WorkItem[];
  communityWork: WorkItem[];
  resumeProjects: ResumeProject[];
  impact: ImpactItem[];
  education: EducationItem[];
  awards: AwardItem[];
  certifications: CertCategory[];
  extracurriculars: {
    achievements: string[];
    leadershipRoles: string[];
    hackathonsAttended: string[];
  };
  skills: {
    technical: string[];
    nonTechnical: string[];
    interpersonal: string[];
    tools: string[];
    interests: string[];
  };
  testimonials: TestimonialItem[];
  eventsOrganised: EventItem[];
  sessionsOrganised: SessionItem[];
  articlesWritten: ArticleItem[];
  settings: {
    resumeUrl: string;
    resumeFileName: string;
    email: string;
    linkedin: string;
    github: string;
    youtube: string;
    twitter: string;
    instagram: string;
    metaTitle: string;
    metaDescription: string;
  };
}

export const DEFAULT_SITE_CONTENT: SiteContent = {
  hero: {
    name: "Manik",
    tagline: "I build for impact and bring people together.",
    bioParagraph1: `Hey, I'm Manik, a community manager and DevRel in ${STATS.city}, moving to Bengaluru in ${STATS.graduation}. Founder of Girls Leading Tech (${STATS.gltMembers} members across ${STATS.gltColleges} colleges).`,
    bioParagraph2: "Community Lead @ Girls Leading Tech, formerly Community Manager @ ProPeers & Association for Cyber Security. CMX Director of the Month, STEM Educator Award winner, and Aspire Leadership Development Program alum.",
    location: STATS.location,
    milestones: [
      "Started YouTube at the age of 14.",
      "Scaled a YouTube channel from 0 to 148K at the age of 16.",
      `Built a non-profit community of ${STATS.gltMembers} girls in tech to empower & support them at the age of 19.`,
      "Met 5,000+ people at the age of 21.",
      "Currently learning AI & upskilling myself.",
    ],
    roles: ["Community Manager", "DevRel", "Technical Writer"],
  },
  about: {
    eyebrow: "About Manik",
    heading: "I bring growth wherever I go.",
    description: "A short story of who I am, what I've built, and why I keep showing up for people.",
    paragraphs: [
      `I'm Manik, a community manager and DevRel based in ${STATS.city}, moving to Bengaluru in ${STATS.graduation}. I've been in the <strong>Community & DevRel</strong> space for the last 3.5 years. I worked across many domains of technology including <strong>AI, Blockchain, Open Source, Cloud, and Cyber Security</strong>.`,
      "I started my journey with <a href=\"https://acssociety.com/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-foreground hover:opacity-80\">ACS</a>, a cyber security centric community where I used to host security talks, do email marketing, and create GTM strategies. Served as a community manager there and led a team of 6. Followed by starting a Blockchain Community called <a href=\"https://www.linkedin.com/company/lamit-club/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-foreground hover:opacity-80\">Lamit Club</a> in my region where I hosted online and offline events, leading a team of 20 people.",
      `With time, I contributed to creating more impact in the developer ecosystem to make it inclusive, so I started a Non-Profit Community called <a href=\"https://www.linkedin.com/company/girlsleadingtech/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-foreground hover:opacity-80\">Girls Leading Tech</a> to support and empower girls across India. Nurtured the community from <strong>0 to ${STATS.gltMembers} girls</strong> across <strong>${STATS.gltColleges} colleges</strong>, impacting thousands of girls via social media, and we organised <strong>${STATS.gltSessions} mentorship sessions</strong>.`,
      `I also represent <a href=\"https://www.cmxhub.com/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-foreground hover:opacity-80\">CMX</a> as their chapter director of my local region where I hosted <strong>${STATS.showGuests} DevRel professionals across ${STATS.showCountries} countries</strong> for The DevRel Uni Show. Recordings are available on my <a href=\"https://www.youtube.com/@themanikdiaries\" class=\"underline underline-offset-4 text-foreground hover:opacity-80\">YouTube Channel</a>.`,
      "I got enrolled in global programs like <a href=\"https://thecommunitycollective.co/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-foreground hover:opacity-80\">The Community Collective</a>, <a href=\"https://www.aspireleaders.org/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-foreground hover:opacity-80\">Aspire Institute</a>, and the <a href=\"https://www.udacity.com/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-foreground hover:opacity-80\">AWS AIML Scholars Fellowship by Udacity</a> where I learnt about community building, AI, leadership, and inclusive use of technology.",
      "To support students of my university, I started <a href=\"https://www.letzconnect.xyz/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"underline underline-offset-4 text-foreground hover:opacity-80\">Letz Connect</a> to connect them with their seniors and provide them with mentorship and the right guidance early on, building a place which I hoped existed before. Grew it to <strong>500+ members</strong>, hosting <strong>100+ meetups in 1 year</strong>.",
      "Along the way I organised many events, hackathons, cohorts, fellowship programs, and mentored many aspiring community leaders and students in their learning phase. Impacting thousands of students through my initiatives.",
    ],
    detailedBio: [
      "My journey began with a simple belief: access to opportunity should never be constrained by background, gender, or location.",
      "Building Girls Leading Tech from scratch taught me that real community isn't built on vanity metrics — it's built on trust, consistency, and genuine care. Over the past few years, we've enabled thousands of young women to break into tech, land global mentorships, and win hackathons.",
      "Beyond community building, my work spans cybersecurity outreach, podcast hosting, virtual cohorts, and educational advocacy. Whether I'm producing The DevRel Uni Show or mentoring a first-time developer, I bring the same energy: high execution, zero fluff, and human-first leadership.",
    ],
    recognitions: [
      "CMX Director of the Month",
      "STEM Educator Award Winner",
      "The Community Collective Scholarship Recipient",
      `Community Lead, Girls Leading Tech (${STATS.gltMembers} Members)`,
    ],
  },
  whatIDo: [
    {
      id: "wido1",
      title: "Build Products",
      description: "I turn ideas into tangible products and experiences — from side projects to full-scale platforms that solve real problems for real people.",
    },
    {
      id: "wido2",
      title: "Grow Communities",
      description: "I build tribes, not audiences. From zero to thousands — I create communities where people genuinely belong and grow together.",
    },
    {
      id: "wido3",
      title: "Create Content",
      description: "Writing on Medium & LinkedIn, podcasting, and producing videos on YouTube — sharing stories, ideas, and lessons along the way.",
    },
  ],
  work: [
    {
      id: "w1",
      role: "Community Lead",
      company: "Girls Leading Tech",
      location: "India",
      period: "July 2024 – Present",
      type: "Hybrid",
      website: "https://www.girlsleadingtech.com/",
      bullets: [
        `Built and led a community of ${STATS.gltMembers} girls from ${STATS.gltColleges} colleges across ${STATS.gltStates} Indian states.`,
        `Grew the community’s digital presence to ${STATS.gltFollowers} followers across social platforms.`,
        `Organized ${STATS.gltSessions} mentorship sessions, workshops, and career guidance programs.`,
      ],
    },
    {
      id: "w2",
      role: "Community Manager",
      company: "ProPeers",
      location: "Delhi",
      period: "Sept 2024 – Oct 2024",
      type: "Remote",
      website: "https://www.propeers.in/",
      bullets: [
        "Reached out to 20+ colleges and 30+ leads for mentors.",
        "Grew the user base by 2,000 through 2 seminars and 1 webinar.",
      ],
    },
    {
      id: "w3",
      role: "Community Manager",
      company: "Association for Cyber Security",
      location: "Chandigarh",
      period: "Dec 2023 – Aug 2024",
      type: "Hybrid",
      website: "https://acssociety.com/",
      bullets: [
        "Organized 10 security talks with an average attendance of 50+ participants each.",
        "Managed logistics and production while coordinating with the design and operations teams.",
        "Reached out to 300+ partners through social media platforms.",
      ],
    },
  ],
  communityWork: [
    {
      id: "c1",
      role: "Chapter Director",
      company: "CMX Mohali",
      location: "Mohali, India",
      period: "",
      type: "",
      website: "https://www.cmxhub.com/",
      bullets: [
        `Grew the chapter to ${STATS.cmxMembers} members and ran ${STATS.cmxEvents} events with speakers from Microsoft, Appwrite and Hashnode.`,
        `Hosted and published The DevRel Uni Show: ${STATS.showGuests} DevRel professionals across ${STATS.showCountries} countries.`,
        "Awarded CMX Director of the Month.",
      ],
    },
    {
      id: "c3",
      role: "Community Lead",
      company: "HackAura",
      location: "Remote",
      period: "",
      type: "",
      website: "https://hackaura.girlsleadingtech.com/",
      bullets: [
        `Ran a ${STATS.hackauraDiscord} member developer Discord: onboarding, moderation and event programming.`,
      ],
    },
    {
      id: "c4",
      role: "Volunteer Lead",
      company: "Devcon VIII",
      location: "",
      period: "",
      type: "",
      website: "",
      bullets: ["Led a team of 20 volunteers to run the conference."],
    },
    {
      id: "c5",
      role: "Campaign Lead",
      company: "Nexus",
      location: "",
      period: "",
      type: "",
      website: "",
      bullets: ["Ran a month-long gaming campaign with a team of 15, ending with 75 participants."],
    },
    {
      id: "c6",
      role: "Builder",
      company: "Letz Connect",
      location: "Chandigarh",
      period: "2023 – Present",
      type: "",
      website: "https://www.letzconnect.xyz/",
      bullets: [
        `Grew a student mentorship network to ${STATS.letzMembers} members and ran ${STATS.letzMeetups} meetups in the first year.`,
      ],
    },
  ],
  resumeProjects: [
    {
      id: "rp1",
      title: "The DevRel Uni Show",
      category: "Podcast Series",
      period: "May 2026 – June 2026",
      website: "https://thedevrelunishow.vercel.app/",
      bullets: [
        `Conceptualized and produced the series featuring ${STATS.showGuests} global developer relations professionals across ${STATS.showCountries} countries.`,
        "Designed and deployed a custom, responsive website to showcase program impact and highlight member profiles.",
      ],
    },
    {
      id: "rp2",
      title: "Machine Learning Cohort",
      category: "Month-long virtual program",
      period: "June 2025 – July 2025",
      website: "/events/organised/ml-cohort",
      bullets: [
        "Led and scaled a month-long ML cohort spanning 7+ countries, driving 1,100+ applications in 3 days.",
        "Drove exceptional engagement and product output, resulting in the successful development of 400+ ML projects.",
      ],
    },
  ],
  impact: [
    {
      id: "imp1",
      metric: STATS.gltMembers,
      title: "Women in Tech Empowered",
      description: `Built Girls Leading Tech across ${STATS.gltColleges} colleges & ${STATS.gltStates} states with zero funding.`,
      category: "Community",
    },
    {
      id: "imp2",
      metric: STATS.gltSessions,
      title: "Mentorship Sessions & Hackathons",
      description: "Organized HackAura (1,700+ hackers) & Global AI Buildathon (700+ hackers).",
      category: "Events",
    },
    {
      id: "imp3",
      metric: "400+",
      title: "Machine Learning Projects",
      description: "Led a month-long global ML cohort with 1,100+ applications in 3 days and participants across 7+ countries.",
      category: "Programs",
    },
    {
      id: "imp4",
      metric: "2,000+",
      title: "User Base Growth Catalyst",
      description: "Upskilled students and community members through interactive seminars at ProPeers.",
      category: "Growth",
    },
  ],
  education: [
    {
      id: "edu1",
      institution: "Chandigarh Group of Colleges, Landran",
      location: "Punjab, India",
      program: "Bachelor of Technology in Computer Science and Engineering",
      period: "Aug 2023 – July 2027",
      link: "https://www.cgc.edu.in/",
    },
  ],
  awards: [
    {
      id: "aw1",
      title: "The Community Collective Programme Scholarship",
      issuer: "The Community Collective",
      date: "",
      description: "Secured a 6,500 USD scholarship for The Community Collective Programme.",
      link: "https://thecommunitycollective.co/",
    },
    {
      id: "aw2",
      title: "Director of the Month",
      issuer: "CMX",
      date: "",
      description: "Awarded Director of the Month by CMX.",
      link: "https://www.cmxhub.com/",
    },
    {
      id: "aw3",
      title: "STEM Educator Award",
      issuer: "SheCanCode",
      date: "",
      description: "Won the STEM Educator Award by SheCanCode.",
      link: "https://shecancode.io/",
    },
    {
      id: "aw4",
      title: "CMX Community MBA Scholarship",
      issuer: "CMX",
      date: "",
      description: "Secured a 500 USD scholarship for the CMX Community MBA.",
      link: "https://www.cmxhub.com/the-community-mba",
    },
  ],
  certifications: [
    {
      id: "cert_resume",
      category: "Professional Development",
      items: [
        { name: "Aspire Leadership Development Program", date: "June 2026", link: "https://www.aspireleaders.org/" },
        { name: "Google Professional Cyber Security Certificate", date: "June 2024", link: "https://www.credly.com/badges/b90a600d-2912-4c89-aa56-9e8e3acd1cb1/public_url" },
        { name: "AWS AIML Scholars Fellowship by Udacity", date: "March 2026", link: "https://www.udacity.com/" },
      ],
    },
  ],
  extracurriculars: {
    achievements: [],
    leadershipRoles: [
      "Contributed to Developer Relations Foundation as a community member by hosting touchpoint calls.",
      "Built Letz Connect, an ecosystem in my local region, to promote peer-to-peer mentorship.",
      "Hosted events as a core team member at Global Shapers Chandigarh Hub by World Economic Forum.",
      "Managed a team of 20 people as a volunteer lead at DevCon VIII organized by Ethereum Foundation.",
    ],
    hackathonsAttended: [],
  },
  skills: {
    interpersonal: ["Leadership", "Public Speaking", "Teamwork", "Decision Making"],
    technical: ["AI Automation", "Vibe Coding"],
    nonTechnical: ["Content Creation", "Hosting Podcasts and Events", "Content Strategy", "GTM", "Community Building"],
    tools: ["GitHub", "VS Code", "Canva", "Notion", "Discord", "Telegram", "Lovable", "Claude", "Antigravity"],
    interests: ["AI", "Blockchain", "Travelling", "Reading", "Content Writing"],
  },
  testimonials: [
    {
      id: "t1",
      person: "Desmond John",
      role: "Founder of Vibe Guide Ventures",
      text: "It was great connecting with Manik and learning about all the good work he's doing in his community.",
      linkedin: "https://www.linkedin.com/in/desmond-john/",
    },
    {
      id: "t2",
      person: "Aashi Raghuvanshi",
      role: "Agentic AI & Automation Engineer",
      text: "Working with Manik is always a pleasure and a huge inspiration.",
      linkedin: "https://www.linkedin.com/in/aashi-raghuwanshi/",
    },
    {
      id: "t3",
      person: "Catherine Infanta",
      role: "Harvard Aspire Leader",
      text: "Manik is a pro multi-tasker and a truly gem of a person. Kudos to his vision towards empowering girls!",
      linkedin: "https://www.linkedin.com/in/catherine-infanta-/",
    },
    {
      id: "t4",
      person: "Samridhi Gupta",
      role: "Google WE Scholar",
      text: "Manik's work is truly inspiring! Big shoutout for building something so impactful. I've had the privilege of watching the community grow and thrive.",
      linkedin: "https://www.linkedin.com/in/samridhi-gupta08/",
    },
  ],
  eventsOrganised: [
    {
      id: "e0",
      title: "Hacktoberfest Hack Day Chandigarh (MLH Supported, 8hrs IRL Hackathon)",
      type: "organised",
      date: "2026",
      location: "Innovation Mission Punjab",
      attendees: "160+ Registrations, 40+ Hackers",
      link: "https://hackdaychandigarh.xyz/",
    },
    {
      id: "e1",
      title: "Global AI Buildathon (700+ Hackers)",
      type: "organised",
      date: "2024",
      attendees: "700+",
      link: "https://www.linkedin.com/company/girlsleadingtech/",
    },
    {
      id: "e2",
      title: "HackAura (1,700+ Hackers, 24h Livestream)",
      type: "organised",
      date: "2024",
      attendees: "1,700+",
      link: "https://www.linkedin.com/company/girlsleadingtech/",
    },
    {
      id: "e3",
      title: "Google Solution Challenge Bootcamp (Chandigarh Edition)",
      type: "hosted",
      date: "2024",
      attendees: "400+",
    },
    {
      id: "e4",
      title: "Startup Seed 7-Hour Summit",
      type: "hosted",
      date: "2024",
      attendees: "170+",
    },
    {
      id: "e5",
      title: "ETH Global India Week Operations (8 Events)",
      type: "organised",
      date: "2025",
      attendees: "1,000+",
      link: "https://www.blockon.biz/",
    },
  ],
  sessionsOrganised: [
    {
      id: "s1",
      title: "Vibe Coding 0 to 1 Workshop",
      type: "hosted",
      link: "https://youtu.be/zzBp4GQLgFc?si=-VIwU3Oe0RxtEWLF",
      speakerName: "Vrijraj Singh",
      speakerRole: "Google Developer Expert",
      speakerLinkedin: "https://www.linkedin.com/in/vrijrajsingh/",
    },
    {
      id: "s2",
      title: "A Panel Discussion on Google WE Scholarship",
      type: "organised",
      link: "https://youtu.be/T92Vx4-Giy4?si=ZfO5VyQlaLM0gEu7",
      speakerName: "Ridhy Arora, Kavya Choudhary & Sravya Uppalapati",
      speakerRole: "WE Scholars 2024",
      speakerLinkedin: "https://www.linkedin.com/in/ridhy-arora-097784258/",
    },
    {
      id: "s3",
      title: "Google STEP Internship Mentorship Session",
      type: "hosted",
      link: "https://youtu.be/N3iP6_oaum0?si=jXy-XsHsepa7VqxL",
      speakerName: "Jigisha Arora",
      speakerRole: "SWE Intern at Google",
      speakerLinkedin: "https://www.linkedin.com/in/jigisha-arora-212ab5256/",
    },
  ],
  articlesWritten: [
    {
      id: "a1",
      title: "Dream Come True — I Attended My First GitHub Field Day",
      platform: "Medium",
      link: "https://medium.com/@manik23265/dream-come-true-i-attended-my-first-github-field-day-fb1fac9f9216",
      category: "Event Experience",
    },
    {
      id: "a2",
      title: "Everything About Girls in Tech",
      platform: "Hashnode",
      link: "https://manik007.hashnode.dev/everything-about-girls-in-tech",
      category: "Community",
    },
    {
      id: "a3",
      title: "Why I Started Girls Leading Tech?",
      platform: "Hashnode",
      link: "https://manik007.hashnode.dev/why-i-started-girls-in-tech",
      category: "Community",
    },
  ],
  settings: {
    resumeUrl: resumeAsset.url,
    resumeFileName: "resume_manik.pdf",
    email: "hey@themanikdiaries.tech",
    linkedin: "https://www.linkedin.com/in/mrmanik/",
    github: "https://github.com/manik-007",
    youtube: "https://www.youtube.com/@manikofficialll",
    twitter: "https://x.com/manikofficialll",
    instagram: "https://www.instagram.com/manikofficialll/",
    metaTitle: "Manik — Community Manager & DevRel",
    metaDescription: "Community manager and DevRel. Founder of Girls Leading Tech.",
  },
};

const STORAGE_KEY = "manik_portfolio_site_content";
const RESUME_VERSION_KEY = "manik_portfolio_resume_version";
const RESUME_CONTENT_VERSION = "2026-12-13";
const CONTACT_VERSION_KEY = "manik_portfolio_contact_version";
const CONTACT_VERSION = "2026-12-17";
const RESUME_FILE_VERSION_KEY = "manik_portfolio_resume_file_version";
const RESUME_FILE_VERSION = "2026-12-17";

export const getSiteContent = (): SiteContent => {
  if (typeof window === "undefined") return DEFAULT_SITE_CONTENT;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      localStorage.setItem(RESUME_VERSION_KEY, RESUME_CONTENT_VERSION);
      return DEFAULT_SITE_CONTENT;
    }
    const parsed = JSON.parse(saved);
    const merged: SiteContent = {
      ...DEFAULT_SITE_CONTENT,
      ...parsed,
      hero: { ...DEFAULT_SITE_CONTENT.hero, ...(parsed.hero || {}) },
      about: { ...DEFAULT_SITE_CONTENT.about, ...(parsed.about || {}) },
      extracurriculars: { ...DEFAULT_SITE_CONTENT.extracurriculars, ...(parsed.extracurriculars || {}) },
      skills: { ...DEFAULT_SITE_CONTENT.skills, ...(parsed.skills || {}) },
      whatIDo: parsed.whatIDo || DEFAULT_SITE_CONTENT.whatIDo,
      work: parsed.work || DEFAULT_SITE_CONTENT.work,
      communityWork: parsed.communityWork || DEFAULT_SITE_CONTENT.communityWork,
      resumeProjects: parsed.resumeProjects || DEFAULT_SITE_CONTENT.resumeProjects,
      impact: parsed.impact || DEFAULT_SITE_CONTENT.impact,
      education: parsed.education || DEFAULT_SITE_CONTENT.education,
      awards: parsed.awards || DEFAULT_SITE_CONTENT.awards,
      certifications: parsed.certifications || DEFAULT_SITE_CONTENT.certifications,
      testimonials: parsed.testimonials || DEFAULT_SITE_CONTENT.testimonials,
      eventsOrganised: parsed.eventsOrganised || DEFAULT_SITE_CONTENT.eventsOrganised,
      sessionsOrganised: parsed.sessionsOrganised || DEFAULT_SITE_CONTENT.sessionsOrganised,
      articlesWritten: parsed.articlesWritten || DEFAULT_SITE_CONTENT.articlesWritten,
      settings: { ...DEFAULT_SITE_CONTENT.settings, ...(parsed.settings || {}) },
    };

    // Apply the uploaded resume once, without resetting unrelated admin content.
    if (localStorage.getItem(RESUME_VERSION_KEY) !== RESUME_CONTENT_VERSION) {
      merged.hero = DEFAULT_SITE_CONTENT.hero;
      merged.about = DEFAULT_SITE_CONTENT.about;
      merged.work = DEFAULT_SITE_CONTENT.work;
      merged.communityWork = DEFAULT_SITE_CONTENT.communityWork;
      merged.resumeProjects = DEFAULT_SITE_CONTENT.resumeProjects;
      merged.impact = DEFAULT_SITE_CONTENT.impact;
      merged.education = DEFAULT_SITE_CONTENT.education;
      merged.awards = DEFAULT_SITE_CONTENT.awards;
      merged.certifications = DEFAULT_SITE_CONTENT.certifications;
      merged.extracurriculars = DEFAULT_SITE_CONTENT.extracurriculars;
      merged.skills = DEFAULT_SITE_CONTENT.skills;
      merged.settings.resumeUrl = DEFAULT_SITE_CONTENT.settings.resumeUrl;
      merged.settings.resumeFileName = DEFAULT_SITE_CONTENT.settings.resumeFileName;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      localStorage.setItem(RESUME_VERSION_KEY, RESUME_CONTENT_VERSION);
    }

    if (localStorage.getItem(CONTACT_VERSION_KEY) !== CONTACT_VERSION) {
      merged.settings.email = DEFAULT_SITE_CONTENT.settings.email;
      merged.communityWork = merged.communityWork.map((item) => item.company === "Letz Connect" ? { ...item, role: "Builder" } : item);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      localStorage.setItem(CONTACT_VERSION_KEY, CONTACT_VERSION);
    }

    if (localStorage.getItem(RESUME_FILE_VERSION_KEY) !== RESUME_FILE_VERSION) {
      merged.settings.resumeUrl = DEFAULT_SITE_CONTENT.settings.resumeUrl;
      merged.settings.resumeFileName = DEFAULT_SITE_CONTENT.settings.resumeFileName;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      localStorage.setItem(RESUME_FILE_VERSION_KEY, RESUME_FILE_VERSION);
    }

    return merged;
  } catch (e) {
    console.error("Failed to load content from localStorage", e);
    return DEFAULT_SITE_CONTENT;
  }
};

export const saveSiteContent = (content: SiteContent) => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    window.dispatchEvent(new Event("site-content-updated"));
  } catch (e) {
    console.error("Failed to save content to localStorage", e);
  }
};

export const resetSiteContent = () => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event("site-content-updated"));
};
