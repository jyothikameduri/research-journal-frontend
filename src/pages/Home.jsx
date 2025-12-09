// src/pages/Home.jsx
import React from "react";
import Hero from "../components/Hero";
import FeatureCard from "../components/FeatureCard";
import IndexingSection from "../components/IndexingSection";
import ArticleCard from "../components/ArticleCard";

export default function Home() {
  return (
    <div className="space-y-8">
      <Hero />

      <section>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-900">Why publish with us?</h2>
          <p className="mt-2 text-gray-600">Open access, transparent peer review, and global visibility for your research.</p>
        </div>

        <div className="mt-6 grid gap-6 grid-cols-1 md:grid-cols-3">
          <FeatureCard
            color="indigo"
            title="Fast Peer Review"
            description="Efficient review workflow and clear timelines for authors."
          />
          <FeatureCard
            color="green"
            title="Open Access"
            description="Research freely available to everyone under permissive licenses."
          />
          <FeatureCard
            color="yellow"
            title="Persistent Identifiers (DOI)"
            description="Assign DOIs to published articles for reliable citation and discoverability."
          />
        </div>
      </section>

  
<section className="mt-10">
  <div className="max-w-6xl mx-auto px-4">
    {/* Centered heading */}
    <div className="text-center mb-6">
      <h3 className="text-2xl font-bold">Latest Articles</h3>
    </div>

    {/* Article list (no outer boxed container) */}
    <div className="space-y-4">
      {[
        {
          title: "AI for Health: A Survey of Recent Techniques",
          authors: "A. Researcher, B. Analyst",
          journalMeta: "Volume 2025 • Issue 1 • 12 pages",
          doi: "10.1234/rj.2025.001",
          tags: ["AI", "Healthcare", "Survey"],
          pdfUrl: "/pdfs/ai-for-health-2025.pdf"
        },
        {
          title: "Blockchain in Education: Use-Cases and Challenges",
          authors: "B. Scholar, C. Educator",
          journalMeta: "Volume 2025 • Issue 1 • 8 pages",
          doi: "10.1234/rj.2025.002",
          tags: ["Blockchain", "Education"],
          pdfUrl: "/pdfs/blockchain-education-2025.pdf"
        },
        {
          title: "Edge Security for IoT Devices",
          authors: "D. Engineer, E. Dev",
          journalMeta: "Volume 2025 • Issue 1 • 10 pages",
          doi: null,
          tags: ["Security", "IoT"],
          pdfUrl: null
        },
        {
          title: "Sustainable Energy Optimization: Case Studies",
          authors: "F. Green, G. Power",
          journalMeta: "Volume 2025 • Issue 1 • 9 pages",
          doi: "10.1234/rj.2025.004",
          tags: ["Energy", "Sustainability"],
          pdfUrl: "/pdfs/energy-optimization-2025.pdf"
        }
      ].map((a, idx) => (
        <ArticleCard key={idx} article={a} />
      ))}
    </div>

    {/* Footer links — simple inline links with outline style */}
    <div className="mt-6 flex items-center justify-center">
      <div className="border border-gray-200 rounded-lg px-4 py-2 flex gap-6">
        <a href="/archives" className="text-indigo-600 hover:underline font-medium">View all articles</a>
      </div>
    </div>
  </div>
</section>

      <IndexingSection />
    </div>
  );
}
