// src/components/ArticleCard.jsx
import React from "react";

/**
 * Compact ArticleCard (no thumbnail)
 * props:
 *  - article: { title, authors, journalMeta, doi, tags = [], pdfUrl }
 */
export default function ArticleCard({ article }) {
  const { title, authors, journalMeta, doi, tags = [], pdfUrl } = article;

  return (
    <article className="bg-white border rounded-lg shadow-sm hover:shadow-md transition p-4">
      {/* content */}
      <div className="min-w-0">
        <h3 className="text-lg font-semibold text-gray-900 leading-snug">{title}</h3>

        <div className="mt-2 text-sm text-gray-600">
          <div className="truncate">{authors}</div>
          <div className="text-xs text-gray-500 mt-1">{journalMeta}</div>
        </div>

        {/* tags */}
        <div className="mt-3 flex flex-wrap gap-2">
          {tags.map((t, i) => (
            <span key={i} className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-700">{t}</span>
          ))}
        </div>

        {/* actions + DOI */}
        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <a
              href={pdfUrl || "#"}
              className={`inline-flex items-center gap-2 px-3 py-1 text-sm rounded ${pdfUrl ? "bg-indigo-600 text-white hover:bg-indigo-700" : "bg-gray-100 text-gray-700 cursor-not-allowed"}`}
              {...(pdfUrl ? { download: true } : {})}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 3v12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M8 11l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              {pdfUrl ? "Download PDF" : "PDF not available"}
            </a>

            <button
              onClick={() => {
                if (doi) {
                  navigator.clipboard?.writeText(doi);
                  // use a non-blocking toast or simple message
                  alert("DOI copied to clipboard");
                } else {
                  alert("DOI not available");
                }
              }}
              className="text-sm px-3 py-1 border rounded text-gray-700 hover:bg-gray-50"
            >
              Cite
            </button>
          </div>

          {/* <div className="text-right text-xs text-gray-500">
            {doi ? (
              <div>
                DOI: <a href={`https://doi.org/${doi}`} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline">{doi}</a>
              </div>
            ) : (
              <div>-</div>
            )}
          </div> */}
        </div>
      </div>
    </article>
  );
}
