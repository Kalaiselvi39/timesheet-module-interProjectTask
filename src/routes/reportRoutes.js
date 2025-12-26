const express = require("express");
const router = express.Router();

const {
  downloadMonthlyReport,
} = require("../controllers/reportController");


router.get(
  "/monthly/:empId/:year/:month",
  downloadMonthlyReport
);

module.exports = router;
