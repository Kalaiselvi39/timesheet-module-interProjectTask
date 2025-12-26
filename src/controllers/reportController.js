const { getTimesheetData } = require("../services/reportService");
const { generateDetailedMonthlyPDF } = require("../utils/pdfGenerator");
const { mockUsers, mockTasks } = require("../services/mockApis");

const downloadMonthlyReport = async (req, res) => {
  try {
    const { empId, year, month } = req.params;

    const rows = await getTimesheetData(
      empId,
      Number(year),
      Number(month)
    );

    if (!rows.length) {
      return res.status(404).json({
        message: "No timesheet data found for this month.",
      });
    }

    const userMap = new Map(mockUsers.map(u => [u.emp_id, u.emp_name]));
    const taskMap = new Map(mockTasks.map(t => [t.task_id, t.task_name]));

 
    const enrichedRows = rows.map(r => ({
      ...r,
      emp_name: userMap.get(r.emp_id) || "Unknown Employee",
      task_name: taskMap.get(r.task_id) || "Unknown Task",
    }));

    const totalHours = enrichedRows.reduce(
      (sum, r) => sum + Number(r.session_hours || 0),
      0
    );

    generateDetailedMonthlyPDF(
      enrichedRows,
      {
        emp_id: empId,
        emp_name: enrichedRows[0].emp_name,
        month: `${month}-${year}`,
        total_hours: totalHours.toFixed(2),
      },
      res
    );

  } catch (err) {
    console.error("PDF ERROR:", err);
    res.status(500).json({ message: "Failed to generate report" });
  }
};

module.exports = { downloadMonthlyReport };
