import type { ServicePageId } from "@/lib/data";

/* Sans zod : ce module est importé par le formulaire client, et le schéma n'a rien à faire dans
   le bundle du navigateur. lib/leads/schema.ts en dérive côté serveur. */

export const TASK_MIN = 20;
export const TASK_MAX = 2000;

export const LEAD_HOURS = ["lt1", "1to3", "3to10", "gt10", "unknown"] as const;
export type LeadHours = (typeof LEAD_HOURS)[number];

export function isLeadHours(value: string): value is LeadHours {
  return (LEAD_HOURS as readonly string[]).includes(value);
}

export const LEAD_SOURCES = [
  "home",
  "software",
  "ai",
  "automation",
  "infra",
  "website",
  "support",
] as const satisfies readonly ("home" | ServicePageId)[];
export type LeadSource = (typeof LEAD_SOURCES)[number];

/** Ce que le visiteur dit chercher. Le dépannage n'en fait pas partie : sa page ne pose pas la question. */
export const LEAD_TOPICS = [
  "software",
  "ai",
  "automation",
  "infra",
  "website",
  "advice",
  "takeover",
] as const;
export type LeadTopic = (typeof LEAD_TOPICS)[number];

export function isLeadTopic(value: string): value is LeadTopic {
  return (LEAD_TOPICS as readonly string[]).includes(value);
}

/** Le temps perdu par semaine ne se mesure que pour une tâche à automatiser. */
export function asksHours(topic: LeadTopic | ""): boolean {
  return topic === "automation";
}

/** Clé du libellé de chaque tranche, dans `I18N.lead` comme dans les libellés résolus du formulaire. */
export const HOURS_LABEL = {
  lt1: "hoursLt1",
  "1to3": "hours1to3",
  "3to10": "hours3to10",
  gt10: "hoursGt10",
  unknown: "hoursUnknown",
} as const satisfies Record<LeadHours, string>;

/** Clé du libellé de chaque type de demande, dans `I18N.lead`. */
export const TOPIC_LABEL = {
  software: "topicSoftware",
  ai: "topicAi",
  automation: "topicAutomation",
  infra: "topicInfra",
  website: "topicWebsite",
  advice: "topicAdvice",
  takeover: "topicTakeover",
} as const satisfies Record<LeadTopic, string>;
