import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Liv Maury — Interaction Design Portfolio" },
      { name: "description", content: "Interaction design student at Malmö University, looking for a fall 2027 internship." },
      { property: "og:title", content: "Liv Maury — Interaction Design Portfolio" },
      { property: "og:description", content: "Interaction design student at Malmö University, looking for a fall 2027 internship." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// The portfolio is a standalone HTML file (public/portfolio.html) the owner pastes into GitHub Pages.
function Index() {
  return <iframe src="/portfolio.html" title="Liv Maury portfolio" className="fixed inset-0 h-full w-full border-0" />;
}
