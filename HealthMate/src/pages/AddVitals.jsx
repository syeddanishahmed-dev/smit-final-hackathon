import { Link } from "react-router-dom";
import { useState } from "react";
import React from "react";

export default function AddVitals() {
  const [bp, setBp] = useState("");
  const [sugar, setSugar] = useState("");
  const [weight, setWeight] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!bp && !sugar && !weight) {
      alert("Please enter at least one vital!");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert("Vitals added successfully!");
      setBp("");
      setSugar("");
      setWeight("");
      setNote("");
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
          <Link to="/upload" className="hover:underline">
            Upload Report
          </Link>
          <Link to="/" className="hover:underline">
            Logout
          </Link>
        </div>
      </nav>

      {/* Add Vitals Form */}
      <div className="max-w-lg mx-auto mt-10 bg-white p-8 rounded-2xl shadow">
        <h2 className="text-2xl font-semibold text-blue-600 mb-4 text-center">
          Add Manual Vitals
        </h2>
        <p className="text-gray-500 text-center mb-6">
          Track your health vitals without a lab report.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-gray-600 mb-1">Blood Pressure (BP)</label>
            <input
              type="text"
              placeholder="e.g. 120/80"
              value={bp}
              onChange={(e) => setBp(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Sugar (mg/dL)</label>
            <input
              type="number"
              placeholder="e.g. 95"
              value={sugar}
              onChange={(e) => setSugar(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Weight (kg)</label>
            <input
              type="number"
              placeholder="e.g. 70"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Notes</label>
            <textarea
              rows="3"
              placeholder="Any extra notes..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 transition-all disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save Vitals"}
          </button>
        </form>
      </div>
    </div>
  );
}
