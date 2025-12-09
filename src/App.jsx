// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import CurrentIssue from "./pages/CurrentIssue";
import Archives from "./pages/Archives";
import Submit from "./pages/Submit";
import EditorialBoard from "./pages/EditorialBoard";
import Contact from "./pages/Contact";
import AuthorGuidelines from "./pages/AuthorGuidelines";
import PublicationCharges from "./pages/PublicationCharges";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/current-issue" element={<CurrentIssue />} />
          <Route path="/archives" element={<Archives />} />
          <Route path="/submit" element={<Submit />} />
          <Route path="/editorial-board" element={<EditorialBoard />} />
          <Route path="/author-guidelines" element={<AuthorGuidelines />} />
          <Route path="/publication-charges" element={<PublicationCharges />} />
          <Route path="/contact" element={<Contact />} />
          {/* optional: 404 route could go here */}
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
