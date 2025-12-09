// src/components/FeatureCard.jsx
import React from "react";

export default function FeatureCard({ title, description, color = "indigo" }) {
  const bg = {
    indigo: "bg-indigo-50",
    green: "bg-green-50",
    yellow: "bg-yellow-50",
  }[color] || "bg-indigo-50";

  return (
    <div className={`${bg} p-6 rounded-lg shadow-sm`}>
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-gray-600">{description}</p>
    </div>
  );
}
