import express from "express";
import cors from "cors";

import reportRoutes from "./routes/reportRoutes.js";
import adminReportRoutes from "./routes/adminReportRoutes.js";
import timesheetRoutes from "./controllers/timesheet/timesheet.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Employee Reports
app.use("/api/reports", reportRoutes);

// Admin Filter + Admin PDF Reports
app.use("/api/admin", adminReportRoutes);
app.use("/api/timesheet", timesheetRoutes);

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});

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
