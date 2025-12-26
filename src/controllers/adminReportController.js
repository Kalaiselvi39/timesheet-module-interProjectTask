const { getAdminFilteredTimesheets } = require("../services/adminReportService");
const { generateAdminTimesheetPDF } = require("../utils/adminPdfGenerator");

const adminFilterReport = async (req, res) => {
  try {
    const { emp_id, task_id, start_date, end_date } = req.body;

    const rows = await getAdminFilteredTimesheets({
      emp_id,
      task_id,
      start_date,
      end_date,
    });

    if (!rows.length) {
      return res.status(404).json({ message: "No timesheet data found" });
    }

    const headerInfo = {
      title: "Admin Timesheet Report",
      emp_id: emp_id || "All",
      task_id: task_id || "All",
      start_date,
      end_date,
    };

    generateAdminTimesheetPDF(rows, headerInfo, res);

  } catch (err) {
    console.error("ADMIN REPORT ERROR:", err);
    res.status(500).json({ message: "Failed to generate admin report" });
  }
};

module.exports = { adminFilterReport };
