import { Link } from "react-router-dom";
import React from "react";
export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-blue-600 p-4 text-white shadow-md flex justify-between items-center">
        <h1 className="text-xl font-bold">HealthMate 💙</h1>
        <div className="space-x-4">
          <Link to="/upload" className="hover:underline">
            Upload Report
          </Link>
          <Link to="/add-vitals" className="hover:underline">
            Add Vitals
          </Link>
          <Link to="/" className="hover:underline">
            Logout
          </Link>
        </div>
      </nav>

      {/* Dashboard Content */}
      <div className="max-w-5xl mx-auto p-6">
        <h2 className="text-2xl font-semibold text-gray-700 mb-6">
          Your Health Dashboard
        </h2>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-lg font-bold text-blue-600 mb-2">
              Total Reports
            </h3>
            <p className="text-3xl font-semibold text-gray-700">5</p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-lg font-bold text-green-600 mb-2">Vitals</h3>
            <p className="text-3xl font-semibold text-gray-700">12 Entries</p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-lg font-bold text-yellow-600 mb-2">AI Insights</h3>
            <p className="text-3xl font-semibold text-gray-700">8 Summaries</p>
          </div>
        </div>

        {/* Recent Reports */}
        <div className="mt-10 bg-white p-6 rounded-xl shadow">
          <h3 className="text-xl font-bold text-gray-700 mb-4">
            Recent Reports
          </h3>

          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b text-gray-600">
                <th className="p-3">Date</th>
                <th className="p-3">Report Type</th>
                <th className="p-3">AI Summary</th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-gray-50">
                <td className="p-3">10 Oct 2025</td>
                <td className="p-3">Blood Test</td>
                <td className="p-3 text-blue-600 cursor-pointer hover:underline">
                  View Summary
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-3">15 Sep 2025</td>
                <td className="p-3">X-Ray</td>
                <td className="p-3 text-blue-600 cursor-pointer hover:underline">
                  View Summary
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
