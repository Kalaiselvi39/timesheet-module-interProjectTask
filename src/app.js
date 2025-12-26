const express = require("express");
const cors = require("cors");

const reportRoutes = require("./routes/reportRoutes");
const adminReportRoutes = require("./routes/adminReportRoutes");
const adminTimesheetRoutes = require("./routes/adminTimesheet"); // ✅ NEW

const app = express();

app.use(cors());
app.use(express.json());

// Employee / General Reports
app.use("/api/reports", reportRoutes);

// Admin PDF & Filter Reports
app.use("/api/admin", adminReportRoutes);

// Admin Monthly JSON Timesheet API
app.use("/api/admin", adminTimesheetRoutes);

app.get("/health", (req,    res) => {
  res.status(200).json({ status: "OK" });
});

module.exports = app;
