import { useEffect, useState } from "react";
import { FileText, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function ViewReports() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/reports")
      .then((res) => res.json())
      .then((data) => setReports(data))
      .catch((err) => console.error("Error fetching reports:", err));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-green-300 flex flex-col items-center p-6">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-green-700 flex items-center gap-2">
            <FileText className="text-green-600" />
            View Reports
          </h2>
          <Link
            to="/dashboard"
            className="flex items-center gap-2 text-green-600 hover:underline"
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </Link>
        </div>

        {/* Reports List */}
        <div className="space-y-4">
          {reports.length > 0 ? (
            reports.map((report) => (
              <div
                key={report.id}
                className="bg-green-50 border border-green-200 rounded-2xl p-5 hover:shadow-md transition-all"
              >
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-lg font-semibold text-green-700">
                    {report.title}
                  </h3>
                  <span
                    className={`text-sm px-3 py-1 rounded-full ${
                      report.status === "Normal"
                        ? "bg-green-100 text-green-700"
                        : report.status === "Good"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {report.status}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-2">📅 {report.date}</p>
                <p className="text-gray-700">{report.result}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-600 text-center">Loading reports...</p>
          )}
        </div>
      </div>
    </div>
  );
}
