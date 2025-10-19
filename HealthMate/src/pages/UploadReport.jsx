import { Link } from "react-router-dom";
import { useState } from "react";
import React from "react";

export default function UploadReport() {
  const [file, setFile] = useState(null);
  const [date, setDate] = useState("");
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file || !date || !type) {
      alert("Please fill all fields");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert("Report uploaded successfully!");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-blue-600 p-4 text-white shadow-md flex justify-between items-center">
        <h1 className="text-xl font-bold">HealthMate 💙</h1>
        <div className="space-x-4">
          <Link to="/dashboard" className="hover:underline">
            Dashboard
          </Link>
          <Link to="/add-vitals" className="hover:underline">
            Add Vitals
          </Link>
          <Link to="/" className="hover:underline">
            Logout
          </Link>
        </div>
      </nav>

      {/* Upload Form */}
      <div className="max-w-lg mx-auto mt-10 bg-white p-8 rounded-2xl shadow">
        <h2 className="text-2xl font-semibold text-blue-600 mb-4 text-center">
          Upload Medical Report
        </h2>
        <p className="text-gray-500 text-center mb-6">
          Upload your report (PDF or Image) and get AI-powered summary.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-gray-600 mb-1">Report Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Report Type</label>
            <input
              type="text"
              placeholder="e.g. Blood Test, X-Ray, Sugar Test"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Upload File</label>
            <input
              type="file"
              accept=".pdf, image/*"
              onChange={(e) => setFile(e.target.files[0])}
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 transition-all disabled:opacity-50"
          >
            {loading ? "Uploading..." : "Upload Report"}
          </button>
        </form>
      </div>
    </div>
  );
}
