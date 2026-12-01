// Builds the service hierarchy: Services -> category (the 8 services in data.js) -> sub-service pages.
// Content lives in src/data.js (categories) and src/data/catalog/<category-slug>.js (sub-services).
import { services } from "../data";
import manifest from "../data/image-manifest.json";
import aiWeb from "../data/catalog/ai-web.js";
import websites from "../data/catalog/websites.js";
import redesign from "../data/catalog/website-redesign.js";
import webApps from "../data/catalog/web-apps-dashboards.js";
import chatbots from "../data/catalog/ai-chatbots-assistants.js";
import agents from "../data/catalog/ai-agents-voice-agents.js";
import aiMl from "../data/catalog/ai-ml.js";
import automation from "../data/catalog/ai-tools-automation.js";

const FILES = {
  "ai-web": aiWeb,
  websites,
  "website-redesign": redesign,
  "web-apps-dashboards": webApps,
  "ai-chatbots-assistants": chatbots,
  "ai-agents-voice-agents": agents,
  "ai-ml": aiMl,
  "ai-tools-automation": automation,
};

// Some items appear under two services in data.js. Each has one page; the other category links to it.
// `all` follows the order of `items` in data.js, so item i links to page i.
const SHARED = {
  "ai-web": ["web-apps-dashboards/admin-dashboards", "web-apps-dashboards/cloud-deployment"],
  "ai-agents-voice-agents": ["ai-chatbots-assistants/human-handoff"],
};
const ORDER = {
  "ai-web": [
    "ai-web/ai-powered-web-apps",
    "ai-web/full-stack-development",
    "ai-web/rest-graphql-apis",
    "web-apps-dashboards/admin-dashboards",
    "ai-web/chatbot-integration",
    "web-apps-dashboards/cloud-deployment",
  ],
};

// Generated images (scripts/generate-images.mjs) are listed in image-manifest.json.
// Anything not generated yet falls back to the original service photo.
const pick = (key, fallback) => manifest[key] || fallback;

const subIndex = new Map();

export const categories = services.map((s) => {
  const file = FILES[s.slug] || { benefits: [], subs: [] };
  const image = pick(`categories/${s.slug}`, s.image);
  const subs = file.subs.map((sub) => {
    const entry = {
      ...sub,
      key: `${s.slug}/${sub.slug}`,
      path: `/services/${s.slug}/${sub.slug}`,
      categorySlug: s.slug,
      categoryTitle: s.title,
      image: pick(`services/${s.slug}/${sub.slug}`, image),
      from: Math.min(...sub.packages.map((p) => p.usd)),
      fastest: Math.min(...sub.packages.map((p) => p.delivery)),
    };
    subIndex.set(entry.key, entry);
    return entry;
  });
  return {
    ...s,
    path: `/services/${s.slug}`,
    image,
    benefits: file.benefits,
    subs,
    from: subs.length ? Math.min(...subs.map((x) => x.from)) : null,
  };
});

export const getRef = (key) => subIndex.get(key);

categories.forEach((c) => {
  c.shared = (SHARED[c.slug] || []).map(getRef).filter(Boolean);
  c.all = ORDER[c.slug] ? ORDER[c.slug].map(getRef).filter(Boolean) : [...c.subs, ...c.shared];
});

// "websites" in a sentence; "AI Chatbots & Assistants" keeps its capitals.
export const inSentence = (title) => (title.startsWith("AI") ? title : title.toLowerCase());

export const allSubs = [...subIndex.values()];
export const getCategory = (slug) => categories.find((c) => c.slug === slug);
export const getSub = (categorySlug, subSlug) => subIndex.get(`${categorySlug}/${subSlug}`);
export const siteImage = (key, fallback) => pick(`site/${key}`, fallback);
