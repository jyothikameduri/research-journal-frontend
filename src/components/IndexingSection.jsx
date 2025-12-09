import React from "react";

export default function IndexingSection() {
  const indexes = [
    { name: "CrossRef DOI", status: "Verified — DOI Registration Active" },
    { name: "Google Scholar", status: "Applied / Processing" },
    { name: "ISSN Registration", status: "Submitted for approval" },
    { name: "UGC-CARE", status: "Planning to apply" },
    { name: "Scopus", status: "Not Applied Yet" },
    { name: "Web of Science", status: "Not Applied Yet" }
  ];

  return (
    <section className="py-12 bg-gray-50" id="indexing">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-4">Indexing Status</h2>

        <p className="text-gray-700 mb-6 max-w-3xl">
          The journal is currently in the process of establishing recognized academic indexing.
          Below is the transparent status of each indexing service.  
          <strong>This page will be updated as approvals are received.</strong>
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {indexes.map((item) => (
            <div
              key={item.name}
              className="border bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition"
            >
              <h3 className="font-semibold text-lg">{item.name}</h3>
              <p className="text-sm text-gray-600 mt-1">{item.status}</p>
            </div>
          ))}
        </div>

        <p className="text-xs text-gray-500 mt-4">
          *Indexing status is publicly updated and does not imply approval unless marked as verified.
        </p>
      </div>
    </section>
  );
}
