import { getAdminFilteredTimesheets } from "../services/adminReportService.js";
import { generateTimesheetPDF } from "../utils/timesheetPdfGenerator.js";


const serializeBigInt = (data) =>
  JSON.parse(
    JSON.stringify(data, (_, value) =>
      typeof value === "bigint" ? value.toString() : value
    )
  );

const adminFilterReport = async (req, res) => {
  try {
    const rows = await getAdminFilteredTimesheets(req.query);

    if (!rows.length) {
      return res.status(404).json({ message: "No timesheet data found" });
    }

    /* ---------- PDF ENDPOINT ---------- */
    if (req.path.includes("/pdf")) {
      return generateTimesheetPDF(
        rows,
        {
          employee_id: req.query.emp_id || "All",
          task_id: req.query.task_id || "All",
          start_date: req.query.start_date || "-",
          end_date: req.query.end_date || "-",
        },
        res,
        {
          title: "Admin Timesheet Report",
          filename: "admin_timesheet.pdf",
          showEmp: false,
          showTask: false,
          showDescription: true,
        }
      );
    }

    /* ---------- JSON ENDPOINT ---------- */
    const safeRows = serializeBigInt(rows);

    res.status(200).json({
      filters: req.query,
      total_records: safeRows.length,
      data: safeRows,
    });
  } catch (err) {
    console.error("ADMIN FILTER ERROR:", err);
    res.status(500).json({ message: "Failed to fetch admin report" });
  }
};

export { adminFilterReport };
