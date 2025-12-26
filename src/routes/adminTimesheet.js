const express = require("express");
const router = express.Router();
const {
  getFilteredTimesheetsJSON,
  downloadFilteredTimesheetPDF,
} = require("../controllers/adminTimesheetController");

// JSON
router.get("/timesheets/filter", getFilteredTimesheetsJSON);

// PDF
router.get("/timesheets/filter/pdf", downloadFilteredTimesheetPDF);

module.exports = router;
