// src/components/Hero.jsx
import React from "react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-white via-indigo-50 to-white rounded-lg p-8 shadow-sm">
      <div className="md:flex md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Publish, share, and discover peer-reviewed research — globally.
          </h1>
          <p className="mt-4 text-gray-700 text-lg">
            Fast, transparent editorial workflow for multidisciplinary research. Open access, ethical, and community-focused.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/submit" className="inline-block px-5 py-3 bg-indigo-600 text-white rounded-md shadow hover:bg-indigo-700">Submit Paper</a>
            <a href="/current-issue" className="inline-block px-5 py-3 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">View Current Issue</a>
          </div>
        </div>

        <div className="mt-6 md:mt-0 md:ml-10 flex-shrink-0">
          {/* lightweight illustration placeholder */}
          <div className="w-56 h-40 bg-indigo-100 rounded-lg flex items-center justify-center">
            <div className="text-indigo-600 font-semibold">Journal Cover</div>
          </div>
        </div>
      </div>
    </section>
  );
}
