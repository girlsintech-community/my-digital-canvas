import { beforeEach, describe, expect, it } from "vitest";
import { DEFAULT_SITE_CONTENT, getSiteContent } from "@/lib/contentStore";
import { STATS } from "@/lib/stats";

describe("December 2026 resume content", () => {
  beforeEach(() => localStorage.clear());

  it("uses the three professional roles and dates from the uploaded resume", () => {
    expect(DEFAULT_SITE_CONTENT.work.map(({ company, period }) => ({ company, period }))).toEqual([
      { company: "Girls Leading Tech", period: "July 2024 – Present" },
      { company: "ProPeers", period: "Sept 2024 – Oct 2024" },
      { company: "Association for Cyber Security", period: "Dec 2023 – Aug 2024" },
    ]);
  });

  it("uses the confirmed Girls Leading Tech reach", () => {
    expect(STATS.gltMembers).toBe("4,500+");
    expect(STATS.gltColleges).toBe("1,100+");
    expect(STATS.gltStates).toBe("25+");
    expect(STATS.gltSessions).toBe("125+");
    expect(STATS.gltFollowers).toBe("20,000+");
  });

  it("uses the two resume projects with their correct dates and outcomes", () => {
    expect(DEFAULT_SITE_CONTENT.resumeProjects.map(({ title, period }) => ({ title, period }))).toEqual([
      { title: "The DevRel Uni Show", period: "May 2026 – June 2026" },
      { title: "Machine Learning Cohort", period: "June 2025 – July 2025" },
    ]);
    expect(DEFAULT_SITE_CONTENT.resumeProjects[1].bullets.join(" ")).toContain("400+ ML projects");
    expect(DEFAULT_SITE_CONTENT.resumeProjects[1].bullets.join(" ")).toContain("1,100+ applications in 3 days");
  });

  it("lists both scholarship amounts and removes the superseded awards", () => {
    const text = DEFAULT_SITE_CONTENT.awards.map((award) => award.description).join(" ");
    expect(DEFAULT_SITE_CONTENT.awards).toHaveLength(4);
    expect(text).toContain("6,500 USD");
    expect(text).toContain("500 USD");
    expect(text).not.toContain("2,600");
    expect(text).not.toContain("6,000");
  });

  it("lists the three certifications with the uploaded dates", () => {
    expect(DEFAULT_SITE_CONTENT.certifications[0].items.map(({ name, date }) => ({ name, date }))).toEqual([
      { name: "Aspire Leadership Development Program", date: "June 2026" },
      { name: "Google Professional Cyber Security Certificate", date: "June 2024" },
      { name: "AWS AIML Scholars Fellowship by Udacity", date: "March 2026" },
    ]);
  });

  it("keeps only the degree and skills stated in the uploaded resume", () => {
    expect(DEFAULT_SITE_CONTENT.education).toHaveLength(1);
    expect(DEFAULT_SITE_CONTENT.education[0].period).toBe("Aug 2023 – July 2027");
    expect(DEFAULT_SITE_CONTENT.skills.technical).toEqual(["AI Automation", "Vibe Coding"]);
    expect(DEFAULT_SITE_CONTENT.skills.tools).toContain("Antigravity");
    expect(DEFAULT_SITE_CONTENT.skills.interests).toEqual(["AI", "Blockchain", "Travelling", "Reading", "Content Writing"]);
  });

  it("migrates an older saved resume without erasing unrelated admin content", () => {
    localStorage.setItem("manik_portfolio_site_content", JSON.stringify({
      ...DEFAULT_SITE_CONTENT,
      settings: { ...DEFAULT_SITE_CONTENT.settings, resumeUrl: "/old-resume.pdf" },
      work: [],
      articlesWritten: [{ id: "keep", title: "Keep me", platform: "Medium", link: "https://example.com" }],
    }));

    const migrated = getSiteContent();
    expect(migrated.settings.resumeUrl).toBe(DEFAULT_SITE_CONTENT.settings.resumeUrl);
    expect(migrated.work.map((item) => item.company)).toEqual(["Girls Leading Tech", "ProPeers", "Association for Cyber Security"]);
    expect(migrated.articlesWritten[0].title).toBe("Keep me");
    expect(localStorage.getItem("manik_portfolio_resume_version")).toBe("2026-12-13");
  });

  it("updates the contact email in saved content without replacing the resume or articles", () => {
    localStorage.setItem("manik_portfolio_resume_version", "2026-12-13");
    localStorage.setItem("manik_portfolio_resume_file_version", "2026-12-17");
    localStorage.setItem("manik_portfolio_site_content", JSON.stringify({
      ...DEFAULT_SITE_CONTENT,
      settings: { ...DEFAULT_SITE_CONTENT.settings, email: "old@example.com", resumeUrl: "/custom-resume.pdf" },
      articlesWritten: [{ id: "keep", title: "Keep me", platform: "Medium", link: "https://example.com" }],
      communityWork: [{ ...DEFAULT_SITE_CONTENT.communityWork.find((item) => item.company === "Letz Connect"), role: "Founder" }],
    }));
    const content = getSiteContent();
    expect(content.settings.email).toBe("hey@themanikdiaries.tech");
    expect(content.settings.resumeUrl).toBe("/custom-resume.pdf");
    expect(content.articlesWritten[0].title).toBe("Keep me");
    expect(content.communityWork[0].role).toBe("Builder");
  });

  it("replaces a previously saved PDF with the new attachment without resetting work", () => {
    localStorage.setItem("manik_portfolio_resume_version", "2026-12-13");
    localStorage.setItem("manik_portfolio_contact_version", "2026-12-17");
    localStorage.setItem("manik_portfolio_site_content", JSON.stringify({
      ...DEFAULT_SITE_CONTENT,
      work: [{ ...DEFAULT_SITE_CONTENT.work[0], role: "My edited role" }],
      settings: { ...DEFAULT_SITE_CONTENT.settings, resumeUrl: "/previous.pdf", resumeFileName: "previous.pdf" },
    }));
    const content = getSiteContent();
    expect(content.settings.resumeUrl).toBe(DEFAULT_SITE_CONTENT.settings.resumeUrl);
    expect(content.settings.resumeFileName).toBe("resume_manik.pdf");
    expect(content.work[0].role).toBe("My edited role");
  });
});
