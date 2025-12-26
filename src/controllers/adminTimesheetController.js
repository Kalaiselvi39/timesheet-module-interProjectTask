const db = require("../config/db");
const PDFDocument = require("pdfkit");

const fetchFilteredTimesheets = async (filters) => {
  const { emp_id, task_id, start_date, end_date } = filters;

  let conditions = [];
  let values = [];
  let index = 1;

  if (emp_id) {
    conditions.push(`emp_id = $${index++}`);
    values.push(emp_id);
  }

  if (task_id) {
    conditions.push(`task_id = $${index++}`);
    values.push(task_id);
  }

  if (start_date) {
    conditions.push(`punch_date >= $${index++}`);
    values.push(start_date);
  }

  if (end_date) {
    conditions.push(`punch_date <= $${index++}`);
    values.push(end_date);
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const query = `
    SELECT
      emp_id,
      task_id,
      punch_date,
      punch_in,
      punch_out,
      session_hours,
      description
    FROM timesheet_punch
    ${whereClause}
    ORDER BY punch_date
  `;

  const result = await db.query(query, values);
  return result.rows;
};

//Json response
const getFilteredTimesheetsJSON = async (req, res) => {
  try {
    const data = await fetchFilteredTimesheets(req.query);

    res.status(200).json({
      filters: req.query,
      total_records: data.length,
      data,
    });
  } catch (err) {
    console.error("FILTER JSON ERROR:", err);
    res.status(500).json({ message: "Failed to fetch filtered timesheets" });
  }
};

//Pdf response 
const downloadFilteredTimesheetPDF = async (req, res) => {
  try {
    const data = await fetchFilteredTimesheets(req.query);

    const doc = new PDFDocument({ margin: 40, size: "A4" });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=filtered_timesheet_report.pdf"
    );

    doc.pipe(res);

   //Tittle
    doc
      .fontSize(18)
      .text("Filtered Timesheet Report", { align: "center" })
      .moveDown(1);

    doc.fontSize(10).font("Helvetica");

    doc.text(`Employee ID : ${req.query.emp_id || "All"}`);
    doc.text(`Task ID     : ${req.query.task_id || "All"}`);
    doc.text(`Start Date  : ${req.query.start_date || "-"}`);
    doc.text(`End Date    : ${req.query.end_date || "-"}`);
    doc.moveDown(1);

    //Header
    doc.fontSize(10).font("Helvetica-Bold");

    const tableTop = doc.y;
    const col = {
      date: 40,
      emp: 90,
      task: 150,
      in: 220,
      out: 270,
      hrs: 330,
    };

    doc.text("Date", col.date, tableTop);
    doc.text("Emp ID", col.emp, tableTop);
    doc.text("Task", col.task, tableTop);
    doc.text("In", col.in, tableTop);
    doc.text("Out", col.out, tableTop);
    doc.text("Hrs", col.hrs, tableTop);

    doc.moveDown(0.5);
    doc.font("Helvetica");

    //Table rows
    data.forEach((row) => {
      doc.text(row.punch_date.toISOString().split("T")[0], col.date);
      doc.text(row.emp_id, col.emp);
      doc.text(row.task_id, col.task);
      doc.text(row.punch_in || "-", col.in);
      doc.text(row.punch_out || "-", col.out);
      doc.text(row.session_hours || "-", col.hrs);
      doc.moveDown(0.5);
    });

    doc.end();
  } catch (err) {
    console.error("FILTER PDF ERROR:", err);
    res.status(500).send("Failed to generate PDF");
  }
};


module.exports = {
  getFilteredTimesheetsJSON,
  downloadFilteredTimesheetPDF,
};
