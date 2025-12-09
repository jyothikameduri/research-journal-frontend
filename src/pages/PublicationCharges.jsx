// src/pages/PublicationCharges.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function PublicationCharges() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold mb-6">Article Publication Charge</h1>

      <p className="text-gray-700 mb-4">
        Our journal operates an open-access model. A one-time publication fee is charged <strong>after acceptance</strong> to cover DOI registration, hosting and archiving costs.
      
      </p>

      {/* Price Card */}
      <div className="bg-white border rounded-lg shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between gap-6">
          <div>
            <h3 className="text-lg font-semibold">Publication Fee (Indian authors)</h3>
            <p className="text-sm text-gray-600 mt-1">One-time fee after manuscript acceptance</p>
          </div>

          <div className="text-right">
            <div className="text-3xl font-extrabold text-gray-900">₹1,500</div>
            <div className="text-sm text-gray-600 mt-1">Indian nationals</div>
          </div>

          <div>
            <Link
              to="/submit"
              className="inline-block px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
            >
              Submit Paper
            </Link>
          </div>
        </div>

        <ul className="mt-6 list-disc pl-6 text-gray-700">
          <li>No extra page charges.</li>
          <li>No hidden fees — transparent pricing.</li>
          <li>Fee includes CrossRef DOI registration and lifetime hosting.</li>
        </ul>
      </div>

      <section className="mb-6">
        <h2 className="text-2xl font-semibold">What the fee includes</h2>
        <ul className="list-disc pl-6 mt-2 text-gray-700">
          <li>Open-access publication with lifetime hosting and downloadable PDF</li>
          <li>CrossRef DOI registration</li>
          <li>e-Certificate of publication</li>
        </ul>
      </section>
    </div>
  );
}
