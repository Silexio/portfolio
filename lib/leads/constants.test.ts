import { describe, expect, it } from "vitest";
import { LEAD_TOPICS, asksHours, isLeadTopic } from "@/lib/leads/constants";

describe("lead topics", () => {
  it("ask for the time lost only when the request is an automation", () => {
    expect(asksHours("automation")).toBe(true);
    for (const topic of LEAD_TOPICS.filter((entry) => entry !== "automation"))
      expect(asksHours(topic)).toBe(false);
    expect(asksHours("")).toBe(false);
  });

  it("pre-select a page's own topic, never the IT-support page", () => {
    expect(isLeadTopic("ai")).toBe(true);
    expect(isLeadTopic("support")).toBe(false);
    expect(isLeadTopic("home")).toBe(false);
  });
});
