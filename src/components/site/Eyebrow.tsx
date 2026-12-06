import { Icon, type IconName } from "@/components/Icon";

/**
 * Every section label gets its own symbol, chosen to match the heading.
 * Keyed by the lower-cased label text so the same label always renders the
 * same icon, and different headings never share one.
 */
const icons: Record<string, IconName> = {
  "about digimark": "building",
  accountability: "scale",
  "ai marketing": "sparkles",
  "ai receptionist": "chat",
  "ai search visibility": "sparkles",
  "ai visibility audit": "scan",
  "apply it": "bolt",
  build: "code",
  "by service": "grid",
  capabilities: "layers",
  careers: "briefcase",
  compare: "columns",
  contact: "mail",
  "content status": "document",
  coverage: "globals",
  delivery: "route",
  demand: "trend",
  diagnosis: "pulse",
  disciplines: "puzzle",
  "editorial standards": "ruler",
  "engagement shapes": "shapes",
  faq: "help",
  "free audit": "check",
  "free tool": "wrench",
  "geo & aeo": "sparkles",
  "honest comparison": "scale",
  "how billing works": "card",
  "how clients use it": "users",
  "how it runs": "cycle",
  "how it works": "gear",
  "how we hire": "user-plus",
  "how we operate": "sliders",
  "how we work": "compass",
  implementation: "gear",
  industries: "building",
  "industry focus": "factory",
  insights: "pen",
  hire: "user-plus",
  "inside signal": "gauge",
  "key takeaways": "bulb",
  "key terms": "book",
  legal: "document",
  limits: "ban",
  "local search": "pin",
  "local work": "briefcase",
  locations: "globals",
  measurement: "gauge",
  "not job hunting?": "link",
  "our system": "cycle",
  "our work": "star",
  overview: "layout",
  "partner faq": "chat",
  plans: "tag",
  pods: "users",
  pricing: "tag",
  process: "cycle",
  "project work": "box",
  recognition: "star",
  removed: "close",
  reporting: "chart",
  request: "plane",
  required: "lock",
  "resellable services": "cart",
  retainers: "calendar",
  scope: "target",
  search: "search",
  "service areas": "map",
  services: "grid",
  setup: "bolt",
  "the approach": "compass",
  "the market": "trend",
  "the playbook": "bookmark",
  "the problem": "alert",
  "the terms": "pen",
  "the work": "star",
  tooling: "code",
  transparency: "eye",
  "usa coverage": "flag",
  "what we build": "box",
  "what we do": "layers",
  "what you get": "box",
  "white label": "share",
  "why digimark": "shield",
  "why it matters": "target",
  "why partners stay": "heart",
  "working together": "share",
  "works with": "link",
};

const rules: [RegExp, IconName][] = [
  [/^.+ services$/, "pin"],
  [/faq|questions?$/i, "help"],
  [/pricing|plans?|billing|cost/i, "tag"],
  [/audit|review|diagnos/i, "scan"],
  [/industr|sector/i, "building"],
  [/location|market|coverage|area|city/i, "pin"],
  [/contact|reachus|enquir/i, "mail"],
  [/partner|white.?label|resell/i, "share"],
  [/process|how we|method|approach|playbook/i, "compass"],
  [/report|measure|result/i, "chart"],
  [/scope|included|capabilit/i, "layers"],
  [/work|case|proof/i, "star"],
  [/ai |geo|aeo|answer|llm/i, "sparkles"],
  [/team|people|pod|hire/i, "users"],
  [/standard|legal|polic|terms/i, "document"],
  [/service/i, "grid"],
];

function toText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(toText).join("");
  if (node && typeof node === "object" && "props" in node) {
    const props = (node as { props?: { children?: React.ReactNode } }).props;
    return props ? toText(props.children) : "";
  }
  return "";
}

const accents = ["#3f72af", "#d9a05b", "#3e8e8a", "#c4645a"];

export function Eyebrow({
  children,
  light = false,
  className = "",
  icon,
}: {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
  icon?: IconName;
}) {
  const label = toText(children).replace(/\s+/g, " ").trim().toLowerCase();
  const resolved: IconName =
    icon ??
    icons[label] ??
    rules.find(([test]) => test.test(label))?.[1] ??
    "sparkles";

  const accent = light
    ? "#dbe2ef"
    : accents[[...label].reduce((sum, char) => sum + char.charCodeAt(0), 0) % accents.length];

  return (
    <span className={`eyebrow${light ? " eyebrow-light" : ""}${className ? " " + className : ""}`}>
      <Icon name={resolved} size={14} className="shrink-0" style={{ color: accent }} />
      {children}
    </span>
  );
}
