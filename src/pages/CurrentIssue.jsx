// src/pages/CurrentIssue.jsx
import React from "react";

export default function CurrentIssue() {
  // placeholder sample list
  const papers = [
    { id: 1, title: "AI for Health: A Survey", authors: "A. Researcher" },
    { id: 2, title: "Blockchain in Education", authors: "B. Scholar" },
  ];

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Current Issue</h2>
      <ul className="space-y-3">
        {papers.map(p => (
          <li key={p.id} className="p-4 border rounded hover:shadow-sm">
            <h3 className="font-medium">{p.title}</h3>
            <p className="text-sm text-gray-600">Authors: {p.authors}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
