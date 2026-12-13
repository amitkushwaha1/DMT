export type Faq = { q: string; a: string };

/**
 * Service-specific availability answer. States the service is delivered,
 * that Digimark has a US office, and how delivery/reporting works.
 */
export function usDeliveryFaq(service: string): Faq {
  return {
    q: `Do you provide ${service} in the USA?`,
    a: `Yes. Digimark provides ${service} to businesses across the United States from our office at 30 N Gould St, Sheridan, Wyoming 82801, supported by our senior delivery team. You get a named strategist, a written scope and reporting you can defend. Communication happens over email and shared documents in your time zone, and execution is remote-first where that suits your team.`,
  };
}

export const usOfficeFaq: Faq = {
  q: "Do you have a US office?",
  a: "Yes. Our US office is at 30 N Gould St, Sheridan, Wyoming 82801, working alongside our distributed delivery team. Strategy, execution and reporting are handled by the same named senior pod, and communication happens over email and shared documents in your local time zone. We work with clients across the United States and Canada.",
};
