import type { Extra } from "./events";

// Cover and gallery pictures are CDN assets, pointers live in src/assets/events/.
const assets = import.meta.glob<{ url: string }>("../assets/events/*.asset.json", { eager: true, import: "default" });
const img = (name: string) => assets[`../assets/events/${name}.webp.asset.json`]?.url;
const li = (handle: string) => `https://www.linkedin.com/in/${handle}/`;
const yt = (id: string) => `https://youtu.be/${id}`;

const GLT_CONTRIBUTIONS = [
  "Reached out to and finalised the speakers and the dates.",
  "Designed the posters with our design team.",
  "Promoted the event across social media.",
  "Coordinated with the speakers and moderated the sessions.",
];

const CODE_CONNECT_ABOUT =
  "A SheBuilds meetup dedicated to advancing gender diversity and equality in tech. Attendees connected with industry experts, heard success stories and strategies for building inclusive workplaces, and explored an exhibition area where teams showcased their projects.";

const CODE_CONNECT_CONTRIBUTIONS = [
  "On ground logistics and operations management.",
  "Crowd management, food vendor management and swag distribution.",
  "Partner and sponsor outreach.",
  "Managed the team and volunteers, including a team of sponsorship volunteers.",
];

// Details for every organised event, keyed by the event name used in events.ts.
export const ORGANISED_EXTRA: Record<string, Extra> = {
  "Hacktoberfest Hack Day Chandigarh": {
    date: "3 October 2026, 9:00 AM to 5:00 PM IST",
    location: "Innovation Mission Punjab, Mohali",
    mode: "Offline",
    duration: "7 hours of hacking",
    role: "Organiser, Letz Connect",
    audience: "Students and builders of every level, from school students to postgraduates",
    registrations: "160+",
    cover: img("hackday-09"),
    images: ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10"].map((n) => img(`hackday-${n}`)).filter(Boolean),
    description:
      "A one day, in person open source hackathon presented by Letz Connect Community and powered by Major League Hacking. It brought beginner to advanced hackers together to build, collaborate and innovate under expert mentorship, and was designed to uplift developer culture across Punjab and the Tri City region.",
    highlights: [
      "<strong>50 hackers</strong> from <strong>7+ colleges</strong> shipped <strong>32 submissions</strong> in 7 hours.",
      "<strong>₹16 Lakhs+ prize pool</strong>, with prizes for Winner, Runner Up, Best Beginner Project, Best Open Source Hack and MLH category prizes.",
      "<strong>Tracks:</strong> Open Source Contributions, AI/ML Innovations, Web3 and Decentralized Tech, and a Beginner Track.",
      "<strong>Featured challenge:</strong> Best Open Source AI Project, built with open source or open weight AI and published in a public GitHub repository.",
      "An inclusive, MLH powered environment with mentor check ins and feedback.",
    ],
    agenda: [
      { time: "09:00 AM", title: "Check in and breakfast" },
      { time: "09:30 AM", title: "Keynote and opening ceremony" },
      { time: "10:00 AM", title: "Hacking phase begins" },
      { time: "01:00 PM", title: "Lunch and networking" },
      { time: "03:30 PM", title: "Hacking ends and project submissions" },
      { time: "04:00 PM", title: "Project demos and judging" },
      { time: "04:45 PM", title: "Closing ceremony and prize distribution" },
    ],
    people: [
      {
        label: "Mentors",
        list: [
          { name: "Alok SKJ", title: "Founder, Campus Eats" },
          { name: "Ashish Mehta", title: "COO, Innovation Mission Punjab" },
          { name: "Ayush Chugh", title: "Software Engineer, Avenue Ticketing" },
          { name: "Gaurav Singh", title: "Founder, CognixAI Labs" },
        ],
      },
      {
        label: "Judges",
        list: [
          { name: "Anurag Mishra", title: "Founder, Cipher Schools" },
          { name: "Dinisha Mehta", title: "Founder, CulturaFi" },
          { name: "Shivani", title: "Co-Founder, Comet AI" },
          { name: "Simarpreet Singh", title: "Founder, Web3Panjab, and Organizer, GDG Jalandhar" },
        ],
      },
      {
        label: "Guests",
        list: [
          { name: "Ansh Maria", title: "Representative, Red Bull" },
          { name: "Dr. Shruti Avasthi", title: "Founder, Comet AI" },
          { name: "Hardeep Kaur", title: "Mindset Coach and Spiritual Healer" },
        ],
      },
    ],
    team: ["Manik (Organizer)", "Rohan Godara", "Divanshi Arora", "Harsh Kumar", "Shagun Ranga", "Aarushi", "Abhinav Uniyal", "Haider", "Harshvardhan", "Jatin", "Kamakshi Sachdeva", "Mehakdeep Singh", "Muskan", "Navpreet Singh", "Ranvir", "Shatakshi Singh", "Shinu Verma", "Shree Sharma", "Vaishnavi", "Vanshika Singh", "Vidhi Balana"],
    sponsors: ["Major League Hacking", "Red Bull", "DigitalOcean", "Render", ".XYZ", "Comet AI", "Cipher Schools", "Tinker Labs", "Dodo Payments", "Girls Leading Tech"],
    partners: ["Innovation Mission Punjab", "VentureNest", "Connect Circles", "GDG Jalandhar", "Aurora", "E-Cell CGC Landran", "The Next Chapter", "EventDevX", "Campus Eats", "Recess Tribe", "Venture Nexus", "Project Hub", "Devantra Innovation", "Knowvy Technologies", "TechAmigos", "The Uniques", "ISTE CGC University", "Fusion Club CEC CGC", "Ascent Circle", "C Square", "Pixel", "Business Orbit", "WeMakeDevs", "The Unmute (media)", "Banana Media Network (media)"],
    website: "https://hackdaychandigarh.xyz/",
    links: [
      { label: "MLH event page", url: "https://events.mlh.com/events/15030-hacktoberfest-hack-day-mohali-x-letz-connect" },
      { label: "Letz Connect", url: "https://letzconnect.xyz/" },
    ],
  },

  "Devcon VIII": {
    date: "3 to 6 November 2026",
    location: "Jio World Centre, Mumbai",
    mode: "Offline",
    duration: "4 days",
    role: "Special Rooms Lead Volunteer",
    audience: "Developers, community builders and Ethereum contributors",
    description: "The Ethereum Foundation's flagship conference for developers, researchers and builders, where I served as a lead volunteer.",
    contributions: [
      "Led the volunteers managing the special rooms.",
      "Handled on ground logistics and management.",
      "Managed volunteers through the four days.",
      "Created content from the venue.",
    ],
    website: "https://devcon.org/en/",
  },

  "EmpowerHer 2025": {
    date: "8 March 2025",
    location: "Pan India",
    mode: "Online",
    duration: "5 hours",
    role: "Organiser and Moderator, Girls Leading Tech",
    audience: "Women in tech",
    registrations: "336",
    cover: img("empowerher-2025"),
    description:
      "A Women's Day special by Girls Leading Tech, built around the theme Elevate, Inspire, Lead. A celebration of strength, resilience and inclusivity, with five back to back expert sessions on entrepreneurship, mental health, leadership, public speaking and overcoming challenges, in a safe space where every woman feels valued and heard.",
    highlights: [
      "<strong>336 registrations</strong>, one of the highest among CMX chapters, and 67 attendees joined live.",
      "Five speakers with decades of experience across Microsoft, Infosys, SAP and their own ventures.",
      "Interactive breakout discussions for real two way conversations.",
    ],
    contributions: [...GLT_CONTRIBUTIONS, "Built the event website."],
    people: [
      {
        label: "Speakers",
        list: [
          { name: "Nidhi Banthia Mehta", title: "Founder and CEO, Self Achievers", link: li("nidhibanthiamehta"), topic: "Entrepreneurship & Strategic Thinking" },
          { name: "Shilpi Mitra", title: "Principal Software Engineering Manager, Microsoft", link: li("shilpimitra") },
          { name: "Rajini Ramesh", title: "Senior Principal Consultant, Infosys", link: li("rameshrajini") },
          { name: "Madhu Sathvik", title: "Founder, Satwa Yoga & Diet Centre", link: "https://www.facebook.com/madhu.sathvik/" },
          { name: "Dr. Naga Swathi T.J", title: "Global Sr. Director, SAP Business AI, SAP", link: li("drnagaswathitj") },
        ],
      },
      {
        label: "Moderators",
        list: [
          { name: "Vijay Laxmi", title: "Community Manager, Girls Leading Tech", link: li("laxmi-vijay") },
          { name: "Bagavati Narayanan", title: "Content Writer Head, Girls Leading Tech", link: li("bagavati-narayanan-98484b292") },
          { name: "Manik", title: "Builder, Girls Leading Tech", link: li("mrmanik") },
        ],
      },
    ],
    recordings: [
      { title: "Entrepreneurship & Strategic Thinking", url: yt("WkiHwfHo-qk") },
      { title: "How to Deal with FOMO, Burnout & Impostor Syndrome", url: yt("pb5cL2zY7U8") },
      { title: "How Leadership & Public Speaking Build Your Confidence", url: yt("pdAkjkFv4i4") },
      { title: "Unlock your Hidden Potential & Live your life to the Fullest", url: yt("QTazZvDYFAw") },
      { title: "Discussion on Mental Health", url: yt("0BBn6bgb_F8") },
    ],
    website: "https://empowerher.girlsleadingtech.com/",
  },

  "EmpowerHer 2.0": {
    date: "8 March 2026",
    location: "Pan India",
    mode: "Online",
    duration: "6 hours",
    role: "Organiser and Moderator, Girls Leading Tech",
    audience: "Women in tech",
    registrations: "200+",
    cover: img("empowerher-2-0"),
    description:
      "From Potential to Power. A one day virtual conference by Girls Leading Tech designed to help girls in tech gain clarity, confidence and career direction, with career clarity sessions, leadership conversations and real networking.",
    highlights: [
      "<strong>9 speakers</strong> from Salesforce, Innovation Women, Sify, LTIMindtree and more.",
      "Speed networking rooms with curated 1:1 sessions across India's top colleges.",
      "Career focused sessions on internships, portfolios, personal branding and career roadmaps.",
      "<strong>Portfolio Build Sprint:</strong> a 7 day guided sprint where <strong>26 women</strong> built and deployed their portfolio websites from scratch.",
    ],
    contributions: [...GLT_CONTRIBUTIONS, "Built the event website."],
    people: [
      {
        label: "Speakers",
        list: [
          { name: "Sobhitha Neelanath", title: "Senior Engineering Leader, Salesforce", link: li("sobhitha-neelanath"), topic: "Career Compass: Prepare & Practice" },
          { name: "Bobbie Carlton", title: "Founder, Innovation Women", link: li("bobbiecarlton"), topic: "The Power of Public Speaking" },
          { name: "Bhagyasrie M Masorkar", title: "AGM CMT (Enterprise Business), Sify Technologies Limited", link: li("bhagyashree-masurkar"), topic: "How Technology Students Can Stay Relevant in the AI Era" },
          { name: "Chaitra Rao", title: "Founder and Managing Partner, People Impact", link: li("craopeopleimpact"), topic: "Recruiters Insights, What Top Tech Firms Want" },
          { name: "Madhura DasGupta Sinha", title: "Founder, Aspire For Her", link: li("madhura-dasgupta-sinha"), topic: "Resilience and Courage, Writing Your Own Life Story" },
          { name: "Su Jella", title: "Executive and Advisor, Nano Insights", link: li("sujella"), topic: "The Rise of Women Leadership" },
          { name: "Jacintha Jayachandran", title: "Founder, HopeWorks Foundation", link: li("jacintha-jayachandran-empowering1milliongirls"), topic: "Courage Above All" },
          { name: "Yashaswini Vismaya", title: "Artificial Intelligence Engineer, LTIMindTree", link: li("yash-vis"), topic: "Introduction to AI Careers" },
          { name: "Bhavana Issar", title: "Founder CEO, Caregiver Saathi", link: li("bhavanaissar"), topic: "Caregiving & Leadership" },
        ],
      },
    ],
    team: ["Ananya Agarwal", "Adyasha Das", "Ishita Soni", "Vijay Laxmi", "Avya Giri", "Mahak Gupta", "Swagita Parida", "Manik"],
    recordings: [
      { title: "Career Compass: Prepare & Practice", url: yt("olgVuJ79HbY") },
      { title: "The Power of Public Speaking", url: yt("zra81UZd6nA") },
      { title: "How Technology Students Can Stay Relevant in the AI Era", url: yt("j_1Bqtf9FRA") },
      { title: "Recruiters Insights, What Top Tech Firms Want", url: yt("5236jNJXB4s") },
      { title: "Resilience and Courage, Writing Your Own Life Story", url: yt("QIJxhEO8WE4") },
      { title: "The Rise of Women Leadership", url: yt("_DH-gVUPICM") },
      { title: "Courage Above All", url: yt("kKUN1YnvRSU") },
      { title: "Introduction to AI Careers", url: yt("h5tUFMQNrAQ") },
      { title: "Caregiving & Leadership", url: yt("hTu4mLX3asc") },
    ],
    website: "https://empowerher2026.girlsleadingtech.com/",
    links: [{ label: "Portfolio Build Sprint", url: "https://empowerher2026.girlsleadingtech.com/portfolio-build-sprint" }],
  },

  "ML Cohort": {
    date: "13 July to 13 August 2025",
    location: "Global",
    mode: "Online",
    duration: "1 month",
    role: "Organiser, Girls Leading Tech",
    audience: "Women in tech",
    registrations: "1,100+ from 7+ countries",
    description:
      "The Amazon ML Summer School Cohort, a month long initiative by Girls Leading Tech to educate and mentor girls in AI. Mentees chose a Beginner or Advance track and followed weekly live sessions, daily challenges, weekly projects, mock tests and a leaderboard, with the top scorer earning the title of ML Queen of the cohort.",
    highlights: [
      "Over <strong>1,100 applications</strong> from 7+ countries, and 600+ mentees joined.",
      "Around 400 projects created through daily challenges and weekly project spotlights.",
      "8 mentors and 11 exclusive mentorship sessions across two tracks.",
      "Beginner syllabus covered Python and Pandas, probability, linear algebra, regression, model evaluation, decision trees, k-NN, SVM and ensemble methods.",
      "Three Amazon ML Summer School mock tests, with DSA coding questions plus ML and maths MCQs.",
      "A mentees directory to connect across colleges, a private Discord channel and a weekly top 10 leaderboard.",
    ],
    contributions: [...GLT_CONTRIBUTIONS, "Built the cohort's Notion microsite."],
    people: [
      {
        label: "Mentors",
        list: [
          { name: "Shreya Mathur", title: "Beginner track, week 1" },
          { name: "Suvendu Mohanty", title: "Advance track, week 1" },
          { name: "Yashika Kukkar", title: "Beginner track, week 2" },
          { name: "Amandeep Singh", title: "Advance track, week 2" },
        ],
      },
    ],
    website: "https://girlsleadingtech.notion.site/Amazon-ML-Summer-School-Cohort-2215d11357bd804cbebaf9fad96e39f6",
  },

  "HackAura": {
    date: "4 to 5 October 2025",
    location: "Pan India",
    mode: "Online",
    duration: "24 hours",
    role: "Organiser, Girls Leading Tech",
    audience: "Students of any course, year, college or country",
    cover: img("hackaura"),
    description:
      "A 24 hour virtual hackathon by Girls Leading Tech that brought together talented minds in technology, design and innovation to build impactful solutions under real world constraints. With diversity at its core, every team had to include at least one female member.",
    highlights: [
      "<strong>1,700+ hackers</strong> and 150+ projects across 3 tracks: AI, Blockchain and Open Innovation.",
      "20 podcasts, 4 quizzes, 3 workshops and 1 gaming activity in a 24 hour livestream.",
      "Hack Learning Weeks through August and September, after the July announcement and pre hackathon session.",
      "Hackers were sorted into four houses: NOVA, LUNO, ASTRA and NYX.",
      "Teams of 1 to 5, with no coding allowed before the start and commit history checked.",
      "Run by a 28 member team across tech, content, design, Discord, PR, partnerships, speaker outreach and hosting.",
    ],
    contributions: [
      ...GLT_CONTRIBUTIONS,
      "Built the website.",
      "Livestreamed for 24 hours on YouTube.",
      "Planned the gaming night.",
      "Made and moderated our Discord server.",
      "Took 12+ interviews, then edited and uploaded each one on our YouTube channel.",
    ],
    people: [
      {
        label: "Speakers",
        list: [
          { name: "Matilde Silva", title: "Community Strategist Advisor, H.E.R DAO", link: li("matildecsilva") },
          { name: "Rieselle Saure", title: "Lead Community Ambassador, Core DAO/Base PH", link: "https://x.com/rie_1497" },
          { name: "Francesco Ciulla", title: "Developer Advocate, daily.dev", link: "https://x.com/Francescociull4" },
          { name: "Dr. Krishna Rao Kathala", title: "Senior Researcher (TDAI), The Ohio State University", link: li("krishnachaitanyarao") },
          { name: "Yajur Bajaj", title: "AI Product Manager, Dubai Holding", link: li("yajurbajaj") },
          { name: "Nandini Taneja", title: "Software Engineer, Microsoft", link: li("nandini-taneja4") },
          { name: "Preetish Kakkar", title: "Senior Computer Graphics Engineer, Adobe", link: li("preeteesh") },
          { name: "Arushi Garg", title: "SDE-1, Adobe", link: li("arushi-garg105") },
          { name: "Anubha Pandey", title: "Data Science Manager, Mastercard", link: li("anubha-pandey-294747161") },
          { name: "Unnati", title: "Data Scientist, Grid Dynamics", link: "https://x.com/unnati_twts" },
          { name: "Riza Farheen", title: "Developer Advocate, Orkes", link: li("riza-farheen") },
          { name: "Gurtej Singh", title: "Senior Manager, Strategy & Growth, bytexl", link: li("gurtej-singh-cse") },
          { name: "Praveen Kumar Purushothaman", title: "Director, Cloudroit", link: li("praveentech") },
          { name: "Souradip Pal", title: "Applied AI Eng., The Cloud Ops Community", link: li("souradip-pal-codes") },
          { name: "Aditi Tiwari", title: "Founder, Sia Health", link: "https://x.com/iamaditi007" },
          { name: "Kanishk Khurana", title: "Developer Relations Engineer, Across Protocol", link: "https://x.com/kanishkkhurana_" },
          { name: "Mohammad Danish", title: "Program Manager, CodeWave Hub", link: li("mohammad-danish-535028294") },
          { name: "Mannan Tyagi", title: "Student, Bennett University", link: li("mannantyagi") },
          { name: "Ankush Dharkar", title: "Founder Coach, Real Dev Squad", link: "https://x.com/ankushdharkar" },
          { name: "Rudrakshi", title: "Intern, Community Manager, TechKareer", link: "https://x.com/rudythetechy" },
          { name: "Narayani Gurunathan", title: "Consultant, Careers, Self Employed", link: "https://x.com/Narayani07" },
          { name: "Ayush Chugh", title: "Full Stack Developer, Avenue Tickets", link: "https://x.com/aayushchugh_x" },
          { name: "Ayush Kumar Prajapati", title: "Outreach partner, Market mafiaa", link: li("ayush-kumar-prajapati-82546235a") },
          { name: "Pankaj Rai", title: "GDE Android, Firebase and AI", link: li("pankajrai16") },
          { name: "Sanjit Singh", title: "Co-Founder, Valkyra Technologies", link: li("sanjit-singh-66374b6a") },
          { name: "Chhavi Garg", title: "Co-founder, Arexa & Bharat XR", link: li("chhaviGG") },
          { name: "Shivam Chhirolya", title: "Senior ML Scientist, Prezent.ai", link: li("shivam-chhirolya") },
          { name: "Manik", title: "Business Development Manager, BlockOn Ventures", link: "https://x.com/themanikdiaries" },
          { name: "Kaushika Anandharaman", title: "Core SWE Developer, Stealth Startup", link: li("kaushika-anandharaman") },
          { name: "Isha Parekh", title: "Jr. DevRel, Pinch", link: "https://x.com/iishaparekh" },
          { name: "Ankita Tripathi", title: "CEO, Nuvoarc", link: "https://x.com/ankitatr_" },
        ],
      },
    ],
    sponsors: ["Aptos", "HeLa Labs", "Duality AI", "Balsamiq", "Interview Cake", "InterviewBuddy", "Wolfram Alpha", "Give My Certificate", "CodeCrafters", ".xyz", "FailSafe", "Slido", "Vonage", "TruScholar", "Dev3Pack", "SheCanCode", "Civo", "Devfolio"],
    partners: ["Code4GovTech", "Postman Community Pune", "Cats in Tech", "H.E.R. DAO Nigeria", "DevLearn", "The Dev Army", "WeMakeDevs", "Welzin", "Zairza", "TechMasters", "GDG UECU", "GirlUp Coders", "Eventopia", "The Elites", "KrowdKraft", "IEEE IGDTUW", "Lamit Club", "Open Source Chandigarh", "TechLeads", "Apna Coding", "Code for India", "Ascent Circle", "GDG on Campus GCET", "EventsInfo", "Minerva Forums", "Tech Education World", "CyberX Nashik", "Devantra", "CMX Mohali", "IEEE BVCOE", "Chain Chapter", "Girls Who ML", "Women AI", "Hack Halt", "LENI Institute of Technology", "Metamorphosis", "GeeksforGeeks NTC", "HackShastra", "Technoryx"],
    website: "https://hackaura.girlsleadingtech.com/",
    links: [
      { label: "Devfolio page", url: "https://hackaura.devfolio.co/" },
      { label: "Humans of Hack Aura", url: "https://hackaura.girlsleadingtech.com/humans" },
      { label: "Houses", url: "https://hackaura.girlsleadingtech.com/tickets" },
    ],
  },

  "Code at Christmas 2025": {
    date: "25 December 2025",
    location: "Pan India",
    mode: "Online",
    duration: "4 hour hackathon, 6 hour livestream",
    role: "Lead Organiser, Girls Leading Tech",
    audience: "Women in tech",
    registrations: "727",
    cover: img("code-at-christmas"),
    description:
      "A 4 hour virtual, girls only hackathon by Girls Leading Tech with a cozy, magical winter atmosphere. It was not about tracks or problem statements, it was about building the project you always dreamed of but never had the time to create. No pressure, no strict rules, just coding for joy with amazing women in tech.",
    highlights: [
      "<strong>727 registrations</strong>, <strong>107 submissions</strong> and <strong>75K+ impressions</strong>.",
      "Seven pre hackathon speaker sessions from 22 to 24 December 2025.",
      "<strong>Winner:</strong> Lithika Murugesan, with a Top 10 Hackers wall of fame.",
      "<strong>Fun activities:</strong> Cozy Corner whiteboard, Roast My Hack, Warm Bytes five minute podcasts and hourly Frosty Brain Breaks quizzes.",
    ],
    contributions: [
      "Came up with the idea and planned the strategy.",
      "Built the website and designed the posters.",
      "Livestreamed on YouTube for 6 hours.",
      "Reached out to speakers and hosted the sessions.",
      "Managed social media and wrote the content.",
      "Reached out to and brought in partners and sponsors.",
    ],
    people: [
      {
        label: "Speakers",
        list: [
          { name: "Gracey Dugar", title: "Co-Founder, LaGravitea", link: li("gracey-dugar-71b55821b"), topic: "Guitar, Coding and a cup of tea" },
          { name: "Ramyashree Shetty", title: "Senior Associate, Data Engineer, Radix", link: li("ramyashree-shetty"), topic: "Ship a Mini App in 45, Vibe Coding with AI (PRD to Prototype)" },
          { name: "Manishka Dubey", title: "Founder, Tinker Techie", link: li("manishka-dubey-871a65202"), topic: "Building Smart, Not Big: How Simple Solutions Win Hackathons" },
          { name: "Ernestine Lerisha John", title: "AI & Quantum Researcher", link: li("ernestine-lerisha-john-4a863a204"), topic: "Quantum Curiosity: Exploring ideas beyond normal coding" },
          { name: "Shreya Sethi", title: "Founder, Xrvisionlabs", link: li("sethishreya"), topic: "From Idea to Product: Turn a Random Idea into a Real App (Vibe Coding)" },
          { name: "Aprajita Verma", title: "Frontend Architect, Mycom", link: li("aprajita-verma-19522814a"), topic: "From Idea to Impact: Designing AI Experiences That Users Trust" },
          { name: "Ajitha Sindhe", title: "Program Coordinator, Code4GovTech", link: li("ajitha-sindhe-63623b105"), topic: "Building for Social Good: DPI's & DPGs" },
        ],
      },
    ],
    team: ["Manik", "Bagavati Narayanan", "Adyasha Das", "Ishita Soni", "Ananya Agarwal", "Akanksha Singh", "Diya Bhat"],
    partners: ["Lovable (Vibe Coding Partner)", "Unstop (Platform Partner)", "Code4GovTech (Community Partner)"],
    recordings: [
      { title: "Guitar, Coding and a cup of tea", url: yt("E02ediWQ7v4") },
      { title: "Ship a Mini App in 45, Vibe Coding with AI", url: yt("AwdAeL9B1w4") },
      { title: "Building Smart, Not Big: How Simple Solutions Win Hackathons", url: yt("8goFETlO3T8") },
      { title: "Quantum Curiosity: Exploring ideas beyond normal coding", url: yt("anNL8jYhjCg") },
      { title: "From Idea to Product: Turn a Random Idea into a Real App", url: yt("hielu7rBxdE") },
      { title: "From Idea to Impact: Designing AI Experiences That Users Trust", url: yt("4WNsXuXLIw8") },
      { title: "Building for Social Good: DPI's & DPGs", url: yt("7j3yI3vZOvE") },
    ],
    website: "https://codeatchristmas.girlsleadingtech.com/",
    links: [{ label: "Unstop page", url: "https://unstop.com/hackathons/code-at-christmas-chandigarh-group-of-colleges-cgc-landran-punjab-1609270" }],
  },

  "Idea 2 Product Fellowship": {
    date: "2026",
    location: "Global",
    mode: "Virtual",
    duration: "1 month",
    role: "Organiser, Girls Leading Tech",
    audience: "Women entrepreneurs and student builders",
    cover: img("i2p-fellowship"),
    description:
      "From idea to product, together. A fellowship by Girls Leading Tech for students who would rather build than enter another pitch competition, with real mentors, a real community and a real launch to real users. No leaderboards, no winners and no demo day theatre, just a small group of student founders helping each other ship.",
    highlights: [
      "Pilot cohort of <strong>12 fellows</strong> from <strong>3 countries</strong> and <strong>9 states</strong>.",
      "<strong>The journey:</strong> Idea, Build, Launch, Iterate.",
      "Weekly mentorship sessions, weekly cohort build sprints with show and tell, and launch support.",
      "Fellows built products such as AWAAZ, a voice first grievance platform, Praedicta, a civic intelligence system, TimeMax, an AI planning assistant, and SnapFind for event photographers.",
      "Introduced to participants at the Vibe Coding 0 to 1 workshop with Google for Developers.",
    ],
    people: [
      {
        label: "Mentors",
        list: [
          { name: "Mannas Narang", title: "Product Engineer, Wander, and angel investor", topic: "The first mentor of the fellowship, guiding fellows from ideation to building" },
          { name: "Varsha Agarwal", title: "Karnataka State VP, AI/ML Stream, WICCI", topic: "Designing scalable systems and AI driven workflows" },
          { name: "Chirag Aggarwal", title: "Founder, Stealth" },
          { name: "Vrijraj Singh", title: "GDE in AI & ML", topic: "Vibe Coding 0 to 1 hands on workshop" },
        ],
      },
    ],
    website: "https://i2pfellowship.girlsleadingtech.com/",
    links: [
      { label: "Meet the fellows", url: "https://i2pfellowship.girlsleadingtech.com/fellows" },
      { label: "The programme", url: "https://i2pfellowship.girlsleadingtech.com/programme" },
    ],
  },

  "Vibe Coding 0 to 1 Workshop": {
    date: "19 April 2026",
    location: "Pan India",
    mode: "Online",
    duration: "2 hrs 20 mins",
    role: "Host and Organiser, Girls Leading Tech",
    audience: "Women in tech",
    registrations: "277",
    description: "A hands on vibe coding workshop with Vrijraj Singh, run in collaboration with Google for Developers.",
    contributions: [
      "Connected with Google for Developers and finalised the event and its agenda.",
      "Made the poster and hosted the session.",
      "Edited and uploaded the video on YouTube.",
      "Made social media posts and shared them across socials.",
    ],
    people: [{ label: "Speaker", list: [{ name: "Vrijraj Singh", title: "GDE in AI & ML" }] }],
    partners: ["Google for Developers"],
    recordings: [{ title: "Vibe Coding 0 to 1 Workshop", url: "https://youtu.be/zzBp4GQLgFc?si=-VIwU3Oe0RxtEWLF" }],
  },

  "Google Solution Challenge Mohali": {
    date: "24 March 2025",
    location: "Chandigarh Group of Colleges, Landran (Mohali)",
    mode: "Offline",
    role: "Core Team Member",
    audience: "Students",
    registrations: "500+",
    description:
      "The GDG Solution Challenge Bootcamp 2025, Chandigarh Edition, hosted by the Department of Science & Computing, CGC-COE, with mentors and experts from Google, Hack2Skill and DataCamp.",
    highlights: ["Hosted <strong>400+ students from 30+ colleges</strong>."],
    contributions: ["Handled on ground logistics and operations.", "Speaker hospitality and escorting.", "Swags management."],
    people: [
      {
        label: "Guests and speakers",
        list: [
          { name: "M. Chockalingam", title: "Technical Director, Nasscom AI" },
          { name: "Chandra Sekaram", title: "COO, Hope Foundation" },
          { name: "Rahul Kumar", title: "Program Manager, Google" },
        ],
      },
    ],
    sponsors: ["Google for Developers"],
    partners: ["Hack2Skill"],
  },

  "Road to Devcon": {
    date: "Saturday, 28 September 2024, 1:00 PM to 5:00 PM",
    location: "Block A2, Chandigarh University, Punjab",
    mode: "Offline",
    duration: "4 hours",
    role: "Lead Organiser",
    audience: "Students",
    registrations: "100+",
    cover: img("road-to-devcon"),
    description:
      "An insightful afternoon supported by Nethermind, diving into blockchain technology and its scaling challenges, with a chance to explore the latest scaling solutions and network with industry leaders and innovators.",
    highlights: ["<strong>110+ registrations</strong> and 70+ attendees."],
    contributions: ["Finalised the speakers.", "Finalised the venue.", "On ground logistics and operations.", "Food vendor management."],
    agenda: [
      { time: "1:00 PM", title: "Start" },
      { time: "1:20 PM", title: "Introduction to Blockchain by Dhruv Garg" },
      { time: "2:00 PM", title: "Scaling Hurdles by Simarpreet Singh" },
      { time: "2:45 PM", title: "Lunch and networking" },
      { time: "3:50 PM", title: "How to Build Meaningful Projects and How Products from Nethermind Can Help You" },
      { time: "4:20 PM", title: "Closing note and group picture" },
    ],
    people: [
      {
        label: "Speakers",
        list: [
          { name: "Simarpreet Singh", title: "DevRel at Tezos", topic: "Scaling Hurdles" },
          { name: "Dhruv Garg", title: "ICP", topic: "Introduction to Blockchain" },
        ],
      },
    ],
    partners: ["Nethermind"],
    links: [{ label: "Luma event page", url: "https://luma.com/ox4pki3i" }],
  },

  "Code & Connect Noida": {
    date: "Sunday, 24 November 2024, 11:00 AM to 4:00 PM",
    location: "Galgotias College of Engineering and Technology, Greater Noida",
    mode: "Offline",
    duration: "5 hours",
    role: "Organiser, SheBuilds",
    cover: img("code-connect-noida"),
    description: CODE_CONNECT_ABOUT,
    highlights: ["Led outreach and sponsorship, managing a 10 member volunteer team."],
    contributions: CODE_CONNECT_CONTRIBUTIONS,
    sponsors: ["GitHub"],
    partners: ["GeeksforGeeks GCET Chapter", "AI Community Ghaziabad", "GDSC ADGIPS", "KUG New Delhi"],
    links: [
      { label: "Luma event page", url: "https://luma.com/w9mxwod7" },
      { label: "SheBuilds meetups", url: "http://www.shebuilds.tech/meetup" },
    ],
  },

  "Code & Connect Delhi": {
    date: "Saturday, 30 November 2024, 11:00 AM to 4:00 PM",
    location: "Devtron (Kubetron Technologies), Sector 44, Gurugram",
    mode: "Offline",
    duration: "5 hours",
    role: "Organiser, SheBuilds",
    registrations: "178",
    cover: img("code-connect-delhi"),
    description: `${CODE_CONNECT_ABOUT} The Delhi edition ran in collaboration with Devtron and Google for Developers, with engaging talks, giveaways, lunch and networking.`,
    highlights: ["<strong>178 attendees</strong> on Luma.", "Led outreach and sponsorship, managing a 10 member volunteer team."],
    contributions: CODE_CONNECT_CONTRIBUTIONS,
    agenda: [
      { time: "10:30 AM", title: "Registration and networking activity" },
      { time: "11:00 AM", title: "Opening ceremony of SheBuilds and Uplifting your career with communities, Akanksha Bhasin" },
      { time: "11:30 AM", title: "UI design and entrepreneurship, Shivangi Singh" },
      { time: "12:00 PM", title: "Product Design, Harshita Hassani" },
      { time: "12:30 PM", title: "MLOps and Open Source, Ayushi Tiwari" },
      { time: "1:00 PM", title: "Lunch and networking" },
      { time: "2:00 PM", title: "GitHub activity and giveaways" },
      { time: "2:30 PM", title: "Beat the ClusterHeadache: The Art of Safe Kubernetes Upgrades, Bhushan" },
      { time: "3:00 PM", title: "Automating Observability with OpenTelemetry, Manoj Kumar Sardana" },
      { time: "3:30 PM", title: "Conclusion, giveaway result and felicitation" },
    ],
    people: [
      {
        label: "Speakers",
        list: [
          { name: "Akanksha Bhasin", title: "Developer Community Evangelist, Devtron", topic: "Uplifting your career with communities" },
          { name: "Shivangi Singh", title: "Hyathi Technologies", topic: "UI design and entrepreneurship" },
          { name: "Harshita Hassani", title: "Senior Product Designer, Optum", topic: "Product Design" },
          { name: "Ayushi Tiwari", title: "Associate SWE, Red Hat", topic: "MLOps and Open Source" },
          { name: "Bhushan", title: "Technical Writer, Devtron", topic: "Beat the ClusterHeadache: The Art of Safe Kubernetes Upgrades" },
          { name: "Manoj Kumar Sardana", title: "Director of Information System and Cloud Operations, HCL Software", topic: "Automating Observability with OpenTelemetry: Simplifying Insights for Modern Systems" },
        ],
      },
    ],
    sponsors: ["GitHub"],
    partners: ["Devtron", "Google for Developers"],
    links: [
      { label: "Luma event page", url: "https://luma.com/qa2gefa9" },
      { label: "SheBuilds meetups", url: "http://www.shebuilds.tech/meetup" },
    ],
  },

  "Code & Connect Chennai": {
    date: "29 December 2024",
    location: "Chennai",
    mode: "Offline",
    duration: "6 hours",
    role: "Organiser, SheBuilds",
    audience: "Women in tech",
    registrations: "208 participants",
    description: "The Chennai edition of the SheBuilds Code & Connect meetup series for women in tech.",
    contributions: ["Secured monetary sponsorship.", "Found the point of contact for Chennai."],
    people: [
      {
        label: "Speakers",
        list: [
          { name: "Roja Gnanavel", topic: "Opening session on building web components using Lit" },
          { name: "Naveen RK", topic: "Conflict free replicated data types (CRDTs) and how they power collaborative tools like Google Docs" },
          { name: "Bavithra Ravichandran", topic: "Practical advice and strategies for students on mastering technical interviews" },
        ],
      },
    ],
    sponsors: ["HerDAO", "GitHub"],
  },

  "Code & Connect Bangalore": {
    date: "8 December 2024, 11:00 AM to 4:00 PM",
    location: "UrbanVault 477, HSR Layout, Bangalore",
    mode: "Offline",
    duration: "5 hours",
    role: "Organiser, SheBuilds",
    audience: "Women in tech",
    registrations: "150+",
    description: "The Bangalore edition of the SheBuilds Code & Connect meetup series for women in tech.",
    contributions: ["Secured monetary sponsorship.", "Found the local point of contact."],
    sponsors: ["HerDAO", "GitHub"],
  },

  "Hackemon": {
    date: "25 to 27 April 2025",
    location: "Galgotias College of Engineering & Technology",
    mode: "Offline",
    duration: "36 hours",
    registrations: "1,700+",
    description:
      "A Pokémon themed hackathon organised by SheBuilds, a tech community focused on empowering women and underrepresented groups in technology. The 36 hour hackathon ran from 10:00 AM IST on 25 April to the evening of 27 April 2025.",
    highlights: ["Spearheaded sponsorship efforts.", "Collaborated with 14 co-organisers and led 9 volunteers."],
    sponsors: ["GitHub"],
  },

  "Starknet Roadshow": {
    date: "24 August 2024, 12:00 PM to 25 August 2024, 5:00 PM",
    location: "Antier Solutions Pvt. Ltd, Sahibzada Ajit Singh Nagar (Mohali)",
    mode: "Offline",
    duration: "2 days",
    role: "Organiser",
    audience: "Web3 developers",
    registrations: "70",
    cover: img("starknet-roadshow"),
    description:
      "The Chandigarh stop of the Starknet India Roadshow, a two day weekend uniting college students, Web2 developers, enthusiasts and Web3 developers to explore Web3 and Starknet through hands on workshops, interactive dapp experiences, onchain gaming sessions and collaborative discussions.",
    highlights: [
      "Around <strong>32,000 STRK</strong>, roughly ₹13,70,000, in prizes across the roadshow.",
      "<strong>Day 1:</strong> Introduction to Blockchain and Web3, Starknet 101, Cairo 101 and an introduction to OnlyDust.",
      "<strong>Day 2:</strong> a panel discussion, then deploying your first smart contract on Starknet with a 2,000 STRK prize pool.",
      "Onchain gaming, job opportunities within the ecosystem and networking on both days.",
    ],
    contributions: ["Formed partnerships.", "Managed on ground operations and logistics."],
    people: [{ label: "Speaker", list: [{ name: "Ankit Bhatia", title: "Lead Blockchain Developer", topic: "The startup journey from 0 to 1" }] }],
    sponsors: ["Starknet"],
    partners: ["Lamit Club", "Web3Panjab"],
    links: [{ label: "Luma event page", url: "https://luma.com/26cwu2t2" }],
  },

  "Blockmeet": {
    date: "Saturday, 21 June 2025",
    location: "Innovation Mission Punjab, Chandigarh",
    mode: "Offline",
    duration: "5 hours",
    role: "Host and Organiser",
    cover: img("blockmeet"),
    description:
      "TFC Blockmeet Chandigarh, Build on XDC. The Foundry Club Blockmeet is where Web3 builders, developers and founders come together to learn, network and explore opportunities on the XDC Network, a high performance, enterprise ready blockchain built for real world applications.",
    highlights: [
      "Builders pitched their MVPs across Web3, AI, RWA, stablecoins and TradeFi and got expert feedback.",
      "Top two MVPs built on XDC could win <strong>$2,000 and $1,000</strong> in XDC tokens.",
      "Priority access to the XDC Accelerator programme, with investment up to $100K.",
    ],
    contributions: [
      "Found the speaker and secured the venue.",
      "Secured the sponsors.",
      "Social media promotions and anchoring.",
      "Vendor management.",
      "Shot content, recorded and edited the video.",
    ],
    people: [{ label: "Speaker", list: [{ name: "Veer Pratap Singh", title: "Tech Lead, Antier Solutions", topic: "Blockchain and AI Agents" }] }],
    sponsors: ["XDC Network"],
    partners: ["The Foundry Club (TFC)", "Foundership"],
    links: [
      { label: "Luma event page", url: "https://luma.com/d3o1216f" },
      { label: "LinkedIn post", url: "https://lnkd.in/p/gR4rXFDV" },
    ],
  },

  "Hack Fest Hackathon": {
    date: "8 April 2025",
    location: "CGC Landran, Punjab",
    mode: "Offline",
    duration: "Full day",
    role: "Lead Coordinator",
    audience: "Students",
    description: "A full day, in person hackathon at CGC Landran, sponsored by SAP.",
    contributions: ["Recruited the team.", "On ground management, operations and logistics."],
    sponsors: ["SAP"],
    links: [{ label: "LinkedIn post", url: "https://lnkd.in/p/gu7FmWS6" }],
  },

  "Bitcoin Pizza Party Ambala": {
    date: "22 May 2025",
    location: "Ambala",
    mode: "Offline",
    duration: "3 hours",
    role: "Organiser and Host",
    audience: "Open to all",
    registrations: "50+",
    description: "A Bitcoin Pizza Day celebration in Ambala, sponsored by PizzaDAO, which I organised, hosted and spoke at.",
    contributions: ["Secured the venue.", "Hosted the event.", "Vendor management.", "Created content and promoted it on social media."],
    people: [{ label: "Speaker", list: [{ name: "Manik" }] }],
    sponsors: ["PizzaDAO"],
    links: [{ label: "LinkedIn post", url: "https://lnkd.in/p/gA-yfNfW" }],
  },

  "HackArCode Hackathon": {
    date: "16 August 2024",
    mode: "Offline",
    role: "Core Team (Partnerships & Sponsorships)",
    registrations: "1,000+",
    description: "An in person hackathon where I was part of the core team for partnerships and sponsorships.",
    contributions: ["Partnerships and sponsorship outreach."],
  },

  "Chandigarh Meetup": {
    location: "Elante Mall, Chandigarh",
    mode: "Offline",
    role: "Host and Organiser",
    audience: "Builders",
    registrations: "10+",
    description: "An informal meetup for builders in Chandigarh, with no speakers, just conversations.",
    contributions: ["Overall event planning and execution."],
    links: [{ label: "LinkedIn post", url: "https://lnkd.in/p/gNVxCQtQ" }],
  },

  "Google Cloud Community Days 2025": {
    date: "Saturday, 30 August 2025",
    location: "Chandigarh University, Chandigarh",
    mode: "Offline",
    duration: "Full day",
    role: "Core Team Member",
    audience: "Students and working professionals",
    registrations: "400+",
    description: "The 2025 Chandigarh edition of Google Cloud Community Days, a full day of sessions on cloud, AI and agents.",
    contributions: [
      "On ground management, logistics and operations.",
      "Overall speaker coordination.",
      "Food and swag distribution.",
      "Helped with production.",
    ],
    people: [
      {
        label: "Speakers",
        list: [
          { name: "Sejal Sud", title: "Content creator", topic: "Using social media beyond scrolling to find career, learning and growth opportunities" },
          { name: "Abhishek Doshi", topic: "Introducing Vibe Coding alongside AI and agent sessions" },
          { name: "Gaurav Khetrapal" },
          { name: "Simar Preet Singh" },
        ],
      },
    ],
    partners: ["Google for Developers"],
    links: [{ label: "LinkedIn post", url: "https://lnkd.in/p/gBrw_MZK" }],
  },

  "Devfest Chandigarh 2025": {
    date: "8 November 2025, 9:00 AM to 5:00 PM IST",
    location: "Swami Vivekanand Institute of Engineering & Technology (SVIET), Banur, Punjab",
    description: "DevFest Chandigarh 2025, hosted by GDG Chandigarh and GDG Cloud Chandigarh.",
    highlights: ["Over <strong>500 developers</strong> from 30+ colleges.", "10+ sessions, hands on workshops, live demos and networking."],
    people: [
      {
        label: "Featured speakers",
        list: [
          { name: "Pankaj Rai", topic: "Building Intelligent Apps with Gen AI" },
          { name: "Gaurav Kheterpal", topic: "Build Your First AI Agent with Google ADK" },
          { name: "Ashish Mehta", topic: "Kickstart Your Startup" },
          { name: "Aprajita Verma", topic: "AI + UX + Angular" },
          { name: "Gaurav Madaan", topic: "From Zero to GenAI Hero" },
        ],
      },
    ],
  },

  "KotlinConf 2024": {
    date: "22 June 2024",
    location: "GL Bajaj Institute of Technology and Management, Greater Noida",
    mode: "Offline",
    duration: "Full day",
    role: "Volunteer (Content Writing)",
    audience: "Students",
    registrations: "2,000+",
    description:
      "KotlinConf 2024 Global in Delhi NCR, a local community watch party and meetup tied to JetBrains' flagship KotlinConf, organised by the Delhi NCR Kotlin User Group with regional GDG chapters and student tech societies.",
    contributions: ["On ground management and logistics.", "Content writing.", "Promotions."],
    people: [
      {
        label: "Speakers",
        list: [
          { name: "Sandeep Jain", title: "Founder, GeeksforGeeks", topic: "Special keynote on tech careers and community building" },
          { name: "Shruti Arora", title: "Developer Relations Professional", topic: "Mastering Cryptography for Secure Kotlin Applications" },
          { name: "Shivangi Pande", title: "Product Designer and A11y Champion, Microsoft", topic: "A11y means accessibility: A case for accessibility" },
          { name: "Dhruv Kumar", title: "Software Engineer, samwell.ai", topic: "Revolutionizing Data: Merging Deep Learning, Web Tech, and Bioinformatics" },
          { name: "Satvik Sharma", title: "Associate Analyst, Information Security, R Systems", topic: "Cyber Security: Awareness" },
          { name: "Pratap Narayan Chaturvedi", title: "Associate Manager, IQVIA", topic: "Software Management (Project Life Cycle Process)" },
          { name: "Sambhrant Tiwari", topic: "Kickstart Your Android Journey: Trends and Internship tips" },
          { name: "Jasbir Singh", topic: "Agent Reactor (Arc), From Our Language Model Operating System (LMOS)" },
          { name: "Jaskeerat Singh", title: "Developer", topic: "The world of Web Architectures" },
          { name: "Jivesh Kalra", title: "AI Enthusiast", topic: "Creating our own DEVIN" },
          { name: "Deepa Chaurasia", title: "Developer", topic: "Understanding Closures in JavaScript: Theory, Application, and Interview Insights" },
          { name: "Lakshya Sinha", title: "UI/UX Designer & Workshop Trainer", topic: "Mastering Design: Unleash your creativity with Graphic Design and UI/UX" },
          { name: "Mridul Kakkar", title: "Organizer, Delhi NCR Kotlin User Group & GDG Lead" },
          { name: "Nitin Pandit", title: "Microsoft MVP & Solution Consultant, Infragistics" },
        ],
      },
    ],
    sponsors: ["Hive (Title Sponsor)", "Google for Developers", "Bobble AI", "GeeksforGeeks", "Interview Buddy (Gold Sponsor)"],
    partners: ["Commudle (Community and Ticketing)", "GLBITM (Venue)", "Tasveer DGI (Photography)", "GDG New Delhi", "GDG Gurugram", "GDG Noida", "AI Community Ghaziabad", "DevXSphere", "Tech Holics", "GDSC GLBITM", "GFG GLBITM Student Chapter", "GDG On Campus GCET", "GDG On Campus Dronacharya Group of Institutions"],
    links: [{ label: "LinkedIn post", url: "https://lnkd.in/p/gzKiS5gg" }],
  },

  "Cybersecurity Workshop": {
    date: "Friday, 10 November 2023",
    location: "CGC Landran, Punjab",
    mode: "Offline",
    duration: "2 hours",
    role: "Core Team Member",
    audience: "Students",
    registrations: "300",
    description: "A cybersecurity workshop for students at CGC Landran, led by Paras Sharma.",
    people: [{ label: "Speaker", list: [{ name: "Paras Sharma", link: li("paras-sharma93") }] }],
  },

  "Ethical Hacking & Cyber Threat Intelligence Workshop": {
    date: "Friday, 2 February 2024",
    location: "CGC Landran, Punjab",
    mode: "Offline",
    duration: "3 hours",
    role: "Core Team Member",
    audience: "Students",
    registrations: "250",
    description: "A hands on workshop on ethical hacking and cyber threat intelligence for students at CGC Landran.",
    contributions: ["Managed the speakers.", "Handled logistics and on ground work."],
    people: [
      {
        label: "Speakers",
        list: [
          { name: "Atinder Mann", link: li("atindermann") },
          { name: "Devansh Shukla", link: li("babadt") },
        ],
      },
    ],
    links: [{ label: "LinkedIn post", url: "https://lnkd.in/p/gtc3Wttp" }],
  },

  "Cyber Security Roadmap Seminar, Cyber 101": {
    date: "26 March 2024",
    location: "CGC Landran, Punjab",
    mode: "Offline",
    duration: "3 hours",
    role: "Core Team Member",
    audience: "Students",
    registrations: "200+",
    description: "Cyber 101, a seminar that laid out a roadmap into cybersecurity for students at CGC Landran.",
    contributions: ["Managed discipline and made announcements.", "Promotions.", "On ground logistics and technical help."],
    people: [{ label: "Speaker", list: [{ name: "Kalyan Bhattacharjee" }] }],
    links: [{ label: "LinkedIn post", url: "https://lnkd.in/p/g6eP644z" }],
  },

  "Road to Blockchain": {
    date: "30 January 2025",
    location: "CGC Landran, Punjab",
    mode: "Offline",
    duration: "3 hours",
    role: "Core Team",
    audience: "Students",
    registrations: "200+",
    description: "An introductory blockchain session for students at CGC Landran.",
    contributions: ["Anchored the event.", "Promotions.", "On ground management and logistics."],
    people: [{ label: "Speaker", list: [{ name: "Harman Puri", link: li("harmanpuri") }] }],
  },
};
