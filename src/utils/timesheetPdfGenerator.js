import PDFDocument from "pdfkit";

/* ---------------- FORMAT HELPERS ---------------- */

const formatDate = d =>
  d ? new Date(d).toISOString().slice(0, 10) : "-";

const formatTime = t =>
  t ? new Date(t).toISOString().slice(11, 16) : "-";

const safeNumber = n =>
  isNaN(Number(n)) ? "0.00" : Number(n).toFixed(2);

const safeText = t =>
  t && String(t).trim() ? String(t) : "-";

/* ---------------- PDF GENERATOR ---------------- */

const generateTimesheetPDF = (
  rows,
  header,
  res,
  options = {
    showEmp: false,
    showTask: false,
    showDescription: true,
    title: "Timesheet Report",
    filename: "timesheet_report.pdf",
  }
) => {
  const doc = new PDFDocument({ size: "A4", margin: 40 });

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename=${options.filename}`
  );

  doc.pipe(res);

  /* ---------- TITLE ---------- */
  doc
    .font("Helvetica-Bold")
    .fontSize(18)
    .text(options.title, { align: "center" })
    .moveDown(1);

  /* ---------- HEADER INFO ---------- */
  doc.fontSize(11).font("Helvetica");

  Object.entries(header).forEach(([key, value]) => {
    doc.text(`${key.replace("_", " ")} : ${value || "-"}`);
  });

  doc.moveDown(1);

  /* ---------- TABLE CONFIG ---------- */

  const startX = 40;
  let x = startX;
  let y = doc.y;
  const rowHeight = 22;

  const columns = [
    { key: "punch_date", label: "Date", width: 80 },
    ...(options.showEmp ? [{ key: "emp_id", label: "Emp ID", width: 80 }] : []),
    ...(options.showTask ? [{ key: "task_id", label: "Task", width: 80 }] : []),
    { key: "punch_in", label: "In", width: 60 },
    { key: "punch_out", label: "Out", width: 60 },
    { key: "session_hours", label: "Hrs", width: 60 },
    ...(options.showDescription
      ? [{ key: "description", label: "Description", width: 195 }]
      : []),
  ];

  /* ---------- TABLE HEADER ---------- */

  doc.font("Helvetica-Bold").fontSize(10);

  columns.forEach(col => {
    doc.text(col.label, x, y, { width: col.width });
    x += col.width;
  });

  y += 16;
  doc.moveTo(startX, y).lineTo(555, y).stroke();

  y += 6;
  doc.font("Helvetica").fontSize(10);

  /* ---------- TABLE ROWS ---------- */

  rows.forEach(row => {
    x = startX;

    columns.forEach(col => {
      let value = "-";

      switch (col.key) {
        case "punch_date":
          value = formatDate(row.punch_date);
          break;
        case "punch_in":
          value = formatTime(row.punch_in);
          break;
        case "punch_out":
          value = formatTime(row.punch_out);
          break;
        case "session_hours":
          value = safeNumber(row.session_hours);
          break;
        default:
          value = safeText(row[col.key]);
      }

      doc.text(value, x, y, { width: col.width });
      x += col.width;
    });

    y += rowHeight;

    if (y > 770) {
      doc.addPage();
      y = 50;
    }
  });

  /* ---------- FOOTER ---------- */

  doc
    .fontSize(9)
    .fillColor("gray")
    .text(`Generated on ${new Date().toLocaleString("en-IN")}`, {
      align: "right",
    });

  doc.end();
};

export { generateTimesheetPDF };
