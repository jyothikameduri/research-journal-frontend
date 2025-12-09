// src/components/Navbar.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import AboutDropdown from "./AboutDropdown";

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        "px-3 py-2 rounded-md text-sm font-medium " +
        (isActive ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-50")
      }
    >
      {children}
    </NavLink>
  );
}

export default function Navbar() {
  return (
    <nav className="bg-white border-b sticky top-0 z-40">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-2xl font-extrabold text-indigo-600">Research<span className="text-gray-800">Journal</span></div>
          <div className="hidden md:flex items-center gap-2">
            <NavItem to="/">Home</NavItem>
            <NavItem to="/current-issue">Current Issue</NavItem>
            <NavItem to="/archives">Archives</NavItem>
            <NavItem to="/submit">Submit</NavItem>
            <AboutDropdown />
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <NavLink to="/contact" className="text-sm text-gray-600 hover:underline">Contact</NavLink>
        </div>

        <div className="md:hidden">
          <details>
            <summary className="px-3 py-2 rounded-md bg-gray-100 cursor-pointer">Menu</summary>
            <div className="p-3 space-y-2">
              <NavItem to="/">Home</NavItem>
              <NavItem to="/current-issue">Current Issue</NavItem>
              <NavItem to="/archives">Archives</NavItem>
              <NavItem to="/submit">Submit</NavItem>
              <div className="border-t pt-2">
                <NavItem to="/author-guidelines">Author Guidelines</NavItem>
                <NavItem to="/editorial-board">Editorial Board</NavItem>
                <NavItem to="/author-guidelines#charges">Article Publication Charge</NavItem>
              </div>
            </div>
          </details>
        </div>
      </div>
    </nav>
  );
}
