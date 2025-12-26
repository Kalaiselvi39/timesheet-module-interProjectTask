const express = require("express");
const router = express.Router();
const { adminFilterReport } = require("../controllers/adminReportController");


router.get("/timesheet/download", async (req, res) => {
  try {
    
    req.body = {
  
      emp_id: req.query.emp_id || undefined,
      task_id: req.query.task_id || undefined,
      start_date: req.query.start_date || "2025-12-01",
      end_date: req.query.end_date || "2025-12-31",
    };

    await adminFilterReport(req, res);
  } catch (err) {
    console.error("ADMIN PDF DOWNLOAD ERROR:", err);
    res.status(500).send("Failed to download PDF");
  }
});

module.exports = router;
