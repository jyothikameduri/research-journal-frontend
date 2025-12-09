// src/components/Footer.jsx
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-12">
      <div className="container mx-auto px-4 py-8 text-sm text-gray-600 flex flex-col md:flex-row justify-between items-center">
        
        {/* Left side: Copyright */}
        <div>
          © {new Date().getFullYear()} Research Journal — All rights reserved.
        </div>

        {/* Middle: For queries */}
        <div className="mt-3 md:mt-0">
          For queries:{" "}
          <a
            href="mailto:editor@researchjournal.org"
            className="text-indigo-600 font-medium hover:underline"
          >
            editor@researchjournal.org
          </a>
        </div>

        {/* Right side: links */}
        <div className="mt-3 md:mt-0 space-x-4">
          <a href="/author-guidelines" className="text-gray-600 hover:underline">Author Guidelines</a>
          <a href="/contact" className="text-gray-600 hover:underline">Contact</a>
        </div>

      </div>
    </footer>
  );
}
