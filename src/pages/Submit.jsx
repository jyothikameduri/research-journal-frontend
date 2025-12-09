// src/pages/Submit.jsx
import React, { useState } from "react";

const ACCEPTED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const MAX_BYTES = 25 * 1024 * 1024; // 25 MB

export default function Submit() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    organization: "",
    country: "",
    title: "",
  });
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ uploading: false, progress: 0, message: "" });

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleFile(e) {
    const f = e.target.files[0];
    if (!f) {
      setFile(null);
      return;
    }
    if (!ACCEPTED_TYPES.includes(f.type)) {
      setErrors(prev => ({ ...prev, file: "Unsupported file type. Accepts: pdf, doc, docx." }));
      setFile(null);
      return;
    }
    if (f.size > MAX_BYTES) {
      setErrors(prev => ({ ...prev, file: "File too large. Max 25 MB." }));
      setFile(null);
      return;
    }
    setErrors(prev => ({ ...prev, file: null }));
    setFile(f);
  }

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Author name is required";
    if (!form.email.trim()) e.email = "Email is required";
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email";
    if (!form.title.trim()) e.title = "Paper title required";
    if (!file) e.file = "Please upload manuscript (pdf/doc/docx)";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    // Use XMLHttpRequest to show progress
    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("email", form.email);
    fd.append("organization", form.organization);
    fd.append("country", form.country);
    fd.append("title", form.title);
    fd.append("manuscript", file);

    setStatus({ uploading: true, progress: 0, message: "" });

    return new Promise((resolve) => {
      const xhr = new XMLHttpRequest();
      xhr.open("POST", "/api/submit", true);

      xhr.upload.onprogress = (evt) => {
        if (evt.lengthComputable) {
          const pct = Math.round((evt.loaded / evt.total) * 100);
          setStatus(s => ({ ...s, progress: pct }));
        }
      };

      xhr.onload = () => {
        setStatus(s => ({ ...s, uploading: false }));
        if (xhr.status >= 200 && xhr.status < 300) {
          setStatus({ uploading: false, progress: 100, message: "Uploaded successfully!" });
          setForm({ name: "", email: "", organization: "", country: "", title: "" });
          setFile(null);
          resolve(true);
        } else {
          setStatus({ uploading: false, progress: 0, message: "Upload failed. Try again." });
          resolve(false);
        }
      };

      xhr.onerror = () => {
        setStatus({ uploading: false, progress: 0, message: "Upload failed. Network error." });
        resolve(false);
      };

      xhr.send(fd);
    });
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-semibold mb-6">Submit Manuscript</h2>

      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow-sm border">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Name of corresponding author <span className="text-red-600">*</span></label>
            <input name="name" value={form.name} onChange={handleChange}
              className="mt-2 block w-full rounded border px-3 py-2" placeholder="Enter full name" />
            {errors.name && <div className="text-red-600 text-sm mt-1">{errors.name}</div>}
          </div>

          <div>
            <label className="block text-sm font-medium">Email (Corresponding author) <span className="text-red-600">*</span></label>
            <input name="email" value={form.email} onChange={handleChange}
              className="mt-2 block w-full rounded border px-3 py-2" placeholder="email@example.com" />
            {errors.email && <div className="text-red-600 text-sm mt-1">{errors.email}</div>}
          </div>

          <div>
            <label className="block text-sm font-medium">Organization</label>
            <input name="organization" value={form.organization} onChange={handleChange}
              className="mt-2 block w-full rounded border px-3 py-2" placeholder="Institution / Organization" />
          </div>

          <div>
            <label className="block text-sm font-medium">Country</label>
            <select name="country" value={form.country} onChange={handleChange}
              className="mt-2 block w-full rounded border px-3 py-2 bg-white">
              <option value="">Select Country</option>
              <option>India</option>
              <option>United States</option>
              <option>United Kingdom</option>
              <option>Other</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium">Title of the paper <span className="text-red-600">*</span></label>
          <input name="title" value={form.title} onChange={handleChange}
            className="mt-2 block w-full rounded border px-3 py-2" placeholder="Paper title" />
          {errors.title && <div className="text-red-600 text-sm mt-1">{errors.title}</div>}
        </div>

        <div>
          <label className="block text-sm font-medium">Upload Manuscript (pdf, doc, docx) <span className="text-red-600">*</span></label>
          <div className="mt-2 flex items-center gap-3">
            <input type="file" onChange={handleFile} accept=".pdf,.doc,.docx,application/msword,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" />
            <div className="text-sm text-gray-600">Accepted formats: .doc, .docx, .pdf — Max 25 MB</div>
          </div>
          {errors.file && <div className="text-red-600 text-sm mt-1">{errors.file}</div>}
          {file && <div className="mt-2 text-sm">Selected file: <strong>{file.name}</strong> ({(file.size/1024/1024).toFixed(2)} MB)</div>}
        </div>

        <div>
          <button type="submit" disabled={status.uploading}
            className="px-5 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-60">
            {status.uploading ? `Uploading ${status.progress}%` : "Submit"}
          </button>
        </div>

        {status.message && <div className={`mt-2 text-sm ${status.message.includes("success") ? "text-green-600" : "text-red-600"}`}>{status.message}</div>}
      </form>
    </div>
  );
}
