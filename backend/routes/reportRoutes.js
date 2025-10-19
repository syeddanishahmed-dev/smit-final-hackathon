import express from "express";
import Report from "../models/reportModel.js";

const router = express.Router();

// POST - Add new report
router.post("/", async (req, res) => {
  try {
    const newReport = new Report(req.body);
    await newReport.save();
    res.status(201).json({ message: "Report uploaded successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET - View all reports
router.get("/", async (req, res) => {
  try {
    const reports = await Report.find();
    res.json(reports);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
