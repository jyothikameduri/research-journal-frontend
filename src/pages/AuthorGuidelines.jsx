// src/pages/AuthorGuidelines.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function AuthorGuidelines() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold mb-6">Author Guidelines</h1>

      <p className="text-gray-700 mb-6">
        Please follow the instructions below when preparing your manuscript.
        Use the template provided on the site, include author details, and
        disclose any conflicts of interest. Submissions are checked for
        originality and ethical compliance.
      </p>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold">Manuscript Preparation</h2>
        <ul className="list-disc pl-6 mt-2 text-gray-700">
          <li>Single-spaced, 12pt font, A4 page size.</li>
          <li>Include abstract, keywords, introduction, methods, results, conclusion and references.</li>
          <li>Use APA / IEEE style for references (specify which for your journal).</li>
        </ul>
      </section>

      
    </div>
  );
}
