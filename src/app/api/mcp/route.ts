import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { pricingPath, servicePath } from "@/lib/paths";
import { plans, addOns } from "@/lib/pricing";
import { planPages } from "@/lib/planPages";
import { areaPages } from "@/lib/areas";
import { industryPages } from "@/lib/industryPages";
import { homeFaqs } from "@/lib/content";

const PROTOCOL_VERSION = "2025-06-18";

const tools = [
  {
    name: "get_company",
    title: "Get company profile",
    description:
      "Return who Digimark Technologies is, what it does, where it works and how to get in touch.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "get_services",
    title: "List services",
    description:
      "List every service Digimark offers with its public URL and a one-line summary.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "get_pricing",
    title: "Get published pricing",
    description:
      "Return the published retainer prices, per-service plan prices and fixed-scope project fees.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "get_locations",
    title: "List service areas",
    description: "List the US and Canada cities Digimark serves with their region.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "get_industries",
    title: "List industries",
    description: "List the industries Digimark has dedicated playbooks for.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "get_faqs",
    title: "Get FAQs",
    description: "Return the most common questions buyers ask about SEO, GEO and pricing.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
];

const pricing = {
  url: `${site.url}/pricing`,
  currency: "USD",
  retainers: plans.map((plan) => ({
    name: plan.name,
    price: plan.price,
    cadence: plan.cadence,
    summary: plan.summary,
    includes: plan.includes,
  })),
  services: Object.values(planPages).map((page) => ({
    name: page.heroTitle,
    url: `${site.url}${pricingPath(page.slug)}`,
    plans: page.plans.map((plan) => ({
      name: plan.name,
      price: plan.price,
      cadence: plan.cadence ?? null,
      summary: plan.summary ?? null,
    })),
  })),
  projects: addOns.map((addOn) => ({
    name: addOn.name,
    price: addOn.price,
    note: addOn.note,
  })),
};

function runTool(name: string) {
  switch (name) {
    case "get_company":
      return {
        name: site.name,
        legalName: site.legalName,
        description: site.description,
        url: site.url,
        email: site.email,
        phoneUS: site.phoneUS,
        phoneIN: site.phoneIN,
        address: site.addressLine,
        services: services.length,
        markets: areaPages.length,
        contactUrl: `${site.url}/contact`,
      };
    case "get_services":
      return services.map((service) => ({
        name: service.name,
        category: service.category,
        summary: service.short,
        url: `${site.url}${servicePath(service.slug)}`,
      }));
    case "get_pricing":
      return pricing;
    case "get_locations":
      return areaPages.map((area) => ({
        city: area.city,
        region: area.region,
        country: area.country,
        url: `${site.url}/${area.slug}-digital-marketing-agency`,
      }));
    case "get_industries":
      return industryPages.map((industry) => ({
        name: industry.name,
        summary: industry.lead,
        url: `${site.url}/industries/${industry.slug}`,
      }));
    case "get_faqs":
      return homeFaqs.map((faq) => ({ question: faq.q, answer: faq.a }));
    default:
      return null;
  }
}

function ok(id: unknown, result: unknown) {
  return Response.json(
    { jsonrpc: "2.0", id: id ?? null, result },
    { headers: corsHeaders() },
  );
}

function fail(id: unknown, code: number, message: string) {
  return Response.json(
    { jsonrpc: "2.0", id: id ?? null, error: { code, message } },
    { status: 200, headers: corsHeaders() },
  );
}

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept, MCP-Protocol-Version, Authorization",
    "Access-Control-Expose-Headers": "MCP-Protocol-Version",
    "Cache-Control": "no-store",
  };
}

export async function POST(request: Request) {
  let body: {
    jsonrpc?: string;
    id?: unknown;
    method?: string;
    params?: { name?: string; arguments?: Record<string, unknown>; protocolVersion?: string };
  };

  try {
    body = await request.json();
  } catch {
    return fail(null, -32700, "Parse error");
  }

  const { id, method, params } = body;

  switch (method) {
    case "initialize":
      return ok(id, {
        protocolVersion: params?.protocolVersion ?? PROTOCOL_VERSION,
        capabilities: { tools: { listChanged: false } },
        serverInfo: {
          name: "com.digimarktechnologies/agency",
          title: "Digimark Technologies",
          version: "1.0.0",
        },
        instructions:
          "Read-only tools for Digimark Technologies. Use get_pricing for retainer prices, per-service plan prices and get_company for contact details.",
      });
    case "notifications/initialized":
      return new Response(null, { status: 202, headers: corsHeaders() });
    case "ping":
      return ok(id, {});
    case "tools/list":
      return ok(id, { tools });
    case "tools/call": {
      const name = params?.name ?? "";
      const data = runTool(name);
      if (data === null) return fail(id, -32602, `Unknown tool: ${name}`);
      return ok(id, {
        content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
        isError: false,
      });
    }
    default:
      return fail(id, -32601, `Method not found: ${method ?? "(none)"}`);
  }
}

export function GET() {
  return Response.json(
    {
      name: "Digimark Technologies MCP",
      transport: "streamable-http",
      endpoint: "/api/mcp",
      card: "/.well-known/mcp/server-card.json",
      methods: ["initialize", "tools/list", "tools/call", "ping"],
    },
    { headers: corsHeaders() },
  );
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders() });
}
