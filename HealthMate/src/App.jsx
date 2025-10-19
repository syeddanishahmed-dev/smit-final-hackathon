import React from "react";
import Login from "./pages/login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import UploadReport from "./pages/UploadReport.jsx";
import AddVitals from "./pages/AddVitals.jsx";
import ViewReport from "./pages/ViewReports.jsx";
import { Route, Routes } from "react-router-dom";

function App() {
  return (
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/upload" element={<UploadReport />} />
        <Route path="/add-vitals" element={<AddVitals />} />
        <Route path="/view-report" element={<ViewReport />} />
      </Routes>
  
  );
}

export default App;
