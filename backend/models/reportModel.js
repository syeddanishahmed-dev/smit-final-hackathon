import mongoose from "mongoose";

const reportSchema = new mongoose.Schema({
  patientName: String,
  age: Number,
  reportType: String,
  reportDate: Date,
  description: String,
});

const Report = mongoose.model("Report", reportSchema);
export default Report;
