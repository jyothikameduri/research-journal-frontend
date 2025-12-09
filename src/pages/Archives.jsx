// src/pages/Archives.jsx
import React, { useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/solid";

export default function Archives() {
  // Example data — later we will fetch this from backend
  const volumes = [
    {
      year: 2025,
      issues: [
        { issue: "Issue 1 (Jan–Mar)", pdf: "/pdfs/2025_issue1.pdf" },
        { issue: "Issue 2 (Apr–Jun)", pdf: "/pdfs/2025_issue2.pdf" },
      ],
    },
    {
      year: 2024,
      issues: [
        { issue: "Issue 1 (Jan–Mar)", pdf: "/pdfs/2024_issue1.pdf" },
        { issue: "Issue 2 (Apr–Jun)", pdf: "/pdfs/2024_issue2.pdf" },
        { issue: "Issue 3 (Jul–Sep)", pdf: "/pdfs/2024_issue3.pdf" },
      ],
    },
  ];

  const [openVolume, setOpenVolume] = useState(null);

  const toggleVolume = (year) => {
    setOpenVolume(openVolume === year ? null : year);
  };

  return (
    <div>
      <h2 className="text-3xl font-semibold mb-6 text-gray-900">Archives (Volumes & Issues)</h2>

      <div className="space-y-4">
        {volumes.map((vol) => (
          <div key={vol.year} className="border rounded-lg shadow-sm">
            
            {/* Volume Header */}
            <button
              onClick={() => toggleVolume(vol.year)}
              className="w-full flex justify-between items-center p-4 bg-gray-50 hover:bg-gray-100 rounded-t-lg"
            >
              <span className="text-lg font-medium text-gray-800">Volume {vol.year}</span>

              {/* Arrow icon rotating */}
              <ChevronDownIcon
                className={`h-5 w-5 text-gray-600 transition-transform duration-200 ${
                  openVolume === vol.year ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Issues List */}
            {openVolume === vol.year && (
              <div className="p-4 border-t space-y-3 bg-white rounded-b-lg">
                {vol.issues.length > 0 ? (
                  vol.issues.map((iss, idx) => (
                    <div
                      key={idx}
                      className="flex justify-between items-center p-3 border rounded hover:bg-gray-50"
                    >
                      <span className="text-gray-800">{iss.issue}</span>
                      <a
                        href={iss.pdf}
                        download
                        className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700 text-sm"
                      >
                        Download PDF
                      </a>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500">No issues available for this volume.</p>
                )}
              </div>
            )}

          </div>
        ))}
      </div>
    </div>
  );
}
