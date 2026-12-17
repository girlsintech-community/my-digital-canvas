import { describe, expect, it } from "vitest";
import { EVENTS_ATTENDED, EVENTS_ORGANISED, EVENTS_SPEAKING, eventsForKind, findEvent, eventPath, eventYear } from "@/lib/events";
import { SUPPORTING_POSTS } from "@/lib/eventsSupportingLinks";

describe("event supporting posts", () => {
  it("attaches all 138 supplied links to the named event and role", () => {
    expect(SUPPORTING_POSTS).toHaveLength(138);
    for (const post of SUPPORTING_POSTS) {
      const event = eventsForKind(post.kind).find((event) => event.name === post.name);
      expect(event, post.name).toBeDefined();
      expect(event?.links?.map((link) => link.url), post.name).toContain(post.url);
    }
  });

  it("matches renamed events without creating duplicate entries", () => {
    for (const events of [EVENTS_ATTENDED, EVENTS_ORGANISED, EVENTS_SPEAKING]) {
      expect(new Set(events.map((event) => event.slug)).size).toBe(events.length);
    }
    expect(EVENTS_ATTENDED.filter((event) => event.name.includes("Field Day"))).toHaveLength(1);
    expect(findEvent("attended", "github-field-day-new-delhi-2024")?.links).toEqual(expect.arrayContaining([
      expect.objectContaining({ url: "https://lnkd.in/p/gZF9FFMi" }),
      expect.objectContaining({ label: "My write up on Medium" }),
    ]));
  });

  it("keeps both confirmed AI meetup posts on the existing Infosys event", () => {
    const event = findEvent("attended", "ai-workshop-by-cncg-chandigarh");
    expect(event?.date).toContain("26 July 2025");
    expect(event?.links?.map((link) => link.url)).toEqual([
      "https://lnkd.in/p/gKm9wbTU", "https://lnkd.in/p/gmJN6esr",
    ]);
  });

  it("keeps different years separate instead of overwriting BECon 2024", () => {
    expect(eventYear(findEvent("attended", "bscon-2024")!)).toBe("2024");
    expect(eventYear(findEvent("attended", "bscon-2025-iit-delhi")!)).toBe("2025");
  });

  it("attaches repeated links to both events as the owner confirmed", () => {
    expect(findEvent("attended", "cmx-connect-direct-office-hours")?.links?.map((link) => link.url))
      .toContain("https://lnkd.in/p/gh8DGx3E");
    expect(findEvent("organised", "google-solution-challenge-mohali")?.links?.map((link) => link.url))
      .toContain("https://lnkd.in/p/gh8DGx3E");
  });

  it("marks the seven newly clarified events as attended", () => {
    for (const name of ["Full Stack Fiesta", "Hack this Fall", "NSD", "IWD 2024 by WTM Delhi", "Dropshipping", "Bera Chain Chandigarh", "Google IO Extended Jammu"]) {
      expect(EVENTS_ATTENDED.find((event) => event.name === name)?.role).toBe("Attendee");
    }
  });

  it("separates all seven speaking appearances with working detail lookups", () => {
    expect(EVENTS_SPEAKING).toHaveLength(7);
    for (const event of EVENTS_SPEAKING) {
      expect(event.role).toBe("Speaker");
      expect(findEvent("speaker", event.slug)).toEqual(event);
      expect(eventPath(event)).toBe(`/events/speaker/${event.slug}`);
    }
  });

  it("moves GenAI Hackathon to organised without losing details or its old URL", () => {
    expect(EVENTS_ATTENDED.find((event) => event.slug === "genai-hackathon")).toBeUndefined();
    const event = findEvent("organised", "genai-hackathon");
    expect(event?.role).toBe("Organiser");
    expect(event?.description).toContain("24 hour");
    expect(findEvent("attended", "genai-hackathon")).toEqual(event);
  });

  it("retains existing event covers when adding supporting links", () => {
    expect(findEvent("organised", "blockmeet")?.cover).toMatch(/^\/__l5e\/assets-v1\//);
    expect(findEvent("organised", "blockmeet")?.links?.map((link) => link.url))
      .toContain("https://lnkd.in/p/gR4rXFDV");
  });
});