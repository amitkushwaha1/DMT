import { Icon, type IconName } from "@/components/Icon";

const rules: [RegExp, IconName][] = [
  [/why/i, "shield"],
  [/pricing|price|plan|cost|budget/i, "chart"],
  [/industr|sector/i, "building"],
  [/location|area|market|city/i, "pin"],
  [/contact|enquir|reach/i, "mail"],
  [/faq|question/i, "book"],
  [/insight|blog|note|article/i, "pen"],
  [/audit|review|check/i, "check"],
  [/white label|partner|resell/i, "users"],
  [/process|how we|method|approach/i, "compass"],
  [/case|proof|work|result/i, "star"],
  [/service|capabilit|deliver/i, "search"],
  [/ai|geo|aeo|answer|llm/i, "sparkles"],
  [/team|role|people/i, "users"],
  [/standard|publish|trust|content/i, "shield"],
  [/legal|privacy|terms/i, "shield"],
];

export function Eyebrow({
  children,
  light = false,
  className = "",
}: {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}) {
  const text = typeof children === "string" ? children : "";
  const match = rules.find(([test]) => test.test(text));
  const icon: IconName = match ? match[1] : "sparkles";

  return (
    <span className={`eyebrow${light ? " eyebrow-light" : ""}${className ? " " + className : ""}`}>
      <Icon name={icon} size={12} className="shrink-0 opacity-80" />
      {children}
    </span>
  );
}
