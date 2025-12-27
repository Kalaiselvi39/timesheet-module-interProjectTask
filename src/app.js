import express from "express";
import cors from "cors";

import reportRoutes from "./routes/reportRoutes.js";
import adminReportRoutes from "./routes/adminReportRoutes.js";
import timesheetRoutes from "./controllers/timesheet/timesheet.routes.js";

const app = express();

/* ---------------- MIDDLEWARES ---------------- */
app.use(cors());
app.use(express.json());

/* ---------------- ROUTES ---------------- */

// Employee / General Reports (Monthly PDF etc.)
app.use("/api/reports", reportRoutes);

// Admin Filter + Admin PDF Reports
app.use("/api/admin", adminReportRoutes);
// Timesheet CRUD
app.use("/api/timesheet", timesheetRoutes);

/* ---------------- HEALTH CHECK ---------------- */
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});

/* ---------------- ROOT ---------------- */
app.get("/", (req, res) => {
  res.json({
    status: "Server Running",
    modules: [
      "/api/timesheet",
      "/api/reports",
      "/api/admin",
    ],
  });
});

export default app;
