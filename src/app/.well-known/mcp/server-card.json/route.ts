import { site } from "@/lib/site";

/**
 * MCP Server Card (SEP-1649).
 * https://github.com/modelcontextprotocol/modelcontextprotocol/issues/1649
 */
const card = {
  $schema: "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
  version: "1.0",
  protocolVersion: "2025-06-18",
  serverInfo: {
    name: "com.digimarktechnologies/agency",
    title: "Digimark Technologies",
    version: "1.0.0",
  },
  description:
    "Read-only MCP server for Digimark Technologies. Look up services, fixed pricing, service areas, industries, FAQs and contact details for a US digital marketing agency.",
  iconUrl: `${site.url}/icon.svg`,
  documentationUrl: `${site.url}/content-status`,
  transport: {
    type: "streamable-http",
    endpoint: "/api/mcp",
  },
  capabilities: {
    tools: {},
  },
  instructions:
    "Call tools/list to see the available read-only tools. Use get_pricing for exact plan prices, get_services for the service catalogue, get_locations for cities served, and get_company for sales contact details.",
  tools: "dynamic",
};

export function GET() {
  return Response.json(card, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET",
      "Access-Control-Allow-Headers": "Content-Type",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

export function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
