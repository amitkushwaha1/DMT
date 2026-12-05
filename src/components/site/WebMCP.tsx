"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

type ModelContext = {
  registerTool?: (tool: unknown, options?: { signal?: AbortSignal }) => Promise<unknown>;
  waitForToolsUntil?: (promise: Promise<unknown>) => void;
};

const tools = [
  {
    name: "get_services",
    description:
      "List every digital marketing service Digimark Technologies offers, with its public URL and a one-line summary.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true },
  },
  {
    name: "get_pricing",
    description:
      "Return Digimark's exact published prices for SEO, PPC, social media, web development and mobile app plans.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true },
  },
  {
    name: "get_company",
    description:
      "Return Digimark's company profile, contact email and phone numbers, and the contact page URL.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true },
  },
  {
    name: "get_locations",
    description: "List the cities Digimark serves with region and the matching city landing page.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true },
  },
  {
    name: "get_industries",
    description: "List the industries Digimark has dedicated search and AI-answer playbooks for.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true },
  },
  {
    name: "open_contact_page",
    description:
      "Navigate the user to the Digimark contact page so they can book a strategy call or send a project brief.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: false },
  },
];

async function callTool(name: string) {
  const response = await fetch("/api/mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name, arguments: {} },
    }),
  });
  const json = await response.json();
  const text = json?.result?.content?.[0]?.text;
  return typeof text === "string" ? text : JSON.stringify(json);
}

/**
 * WebMCP: expose read-only site tools to in-browser agents on page load.
 * Progressive enhancement — browsers without the API ignore it.
 */
export function WebMCP() {
  const router = useRouter();

  useEffect(() => {
    const modelContext =
      (document as unknown as { modelContext?: ModelContext }).modelContext ??
      (navigator as unknown as { modelContext?: ModelContext }).modelContext;

    if (!modelContext?.registerTool) return;

    const controllers: AbortController[] = [];

    const registration = Promise.allSettled(
      tools.map((tool) => {
        const controller = new AbortController();
        controllers.push(controller);
        const execute =
          tool.name === "open_contact_page"
            ? async () => {
                router.push("/contact");
                return "Navigated to /contact";
              }
            : async () => callTool(tool.name);

        try {
          return Promise.resolve(
            modelContext.registerTool?.({ ...tool, execute }, { signal: controller.signal }),
          );
        } catch {
          return Promise.resolve();
        }
      }),
    );

    modelContext.waitForToolsUntil?.(registration);

    return () => {
      for (const controller of controllers) controller.abort();
    };
  }, [router]);

  return null;
}
