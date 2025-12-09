// src/components/AboutDropdown.jsx
import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";

export default function AboutDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function onDocClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <div ref={ref} className="relative inline-block text-left">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex items-center gap-1 px-2 py-1 rounded-md text-sm text-gray-700 hover:bg-gray-50"
      >
        <span>About</span>
        <span className={`transition-transform ${open ? "rotate-180" : ""}`}>▾</span>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-56 bg-white border rounded-md shadow-lg z-50">
          <div className="py-2">
            <Link
  to="/publication-charges"
  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
  onClick={() => setOpen(false)}
>
  Article Publication Charges
</Link>


            <Link
              to="/author-guidelines"
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
              onClick={() => setOpen(false)}
            >
              Author Guidelines
            </Link>

            <Link
              to="/editorial-board"
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
              onClick={() => setOpen(false)}
            >
              Editorial Board
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
