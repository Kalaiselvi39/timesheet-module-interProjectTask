import PDFDocument from "pdfkit";

const safeText = (v) => {
  if (v === null || v === undefined) return "-";
  return String(v);
};

const formatDate = (d) => {
  if (!d) return "-";
  const date = new Date(d);
  return isNaN(date.getTime()) ? "-" : date.toISOString().slice(0, 10);
};

const formatTime = (t) => {
  if (!t) return "-";
  if (typeof t === "string") return t.slice(0, 5);
  if (t instanceof Date) return t.toTimeString().slice(0, 5);
  return "-";
};

const safeDecimal = (v) => {
  try {
    if (v === null || v === undefined) return "0.00";
    if (typeof v === "number") return v.toFixed(2);
    if (typeof v === "string") return Number(v).toFixed(2);
    if (typeof v === "object" && v.toString) {
      return Number(v.toString()).toFixed(2);
    }
    return "0.00";
  } catch {
    return "0.00";
  }
};

function generateDetailedMonthlyPDF(rows, meta, res) {
  const doc = new PDFDocument({ size: "A4", margin: 40 });

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename=Monthly_Report_${meta.emp_id}_${meta.month}.pdf`
  );

  doc.on("error", (err) => {
    console.error("PDF stream error:", err);
    if (!res.headersSent) {
      res.status(500).end();
    }
  });

  doc.pipe(res);

  // Header
  doc.fontSize(18).text("Monthly Progress Report", { align: "center" });
  doc.moveDown(1);

  doc.fontSize(11);
  doc.text(`Employee ID : ${safeText(meta.emp_id)}`);
  doc.text(`Employee Name : ${safeText(meta.emp_name)}`);
  doc.text(`Month : ${safeText(meta.month)}`);
  doc.text(`Total Hours : ${safeDecimal(meta.total_hours)}`);
  doc.moveDown(1.5);

  // Table header
  const col = {
    date: 40,
    task: 110,
    in: 170,
    out: 230,
    hrs: 300,
    desc: 360,
  };
  const startY = doc.y;

  doc.font("Helvetica-Bold").fontSize(10);
  doc.text("Date", col.date, startY);
  doc.text("Task ID", col.task, startY);
  doc.text("In Time", col.in, startY);
  doc.text("Out Time", col.out, startY);
  doc.text("Worked Hrs", col.hrs, startY);
  doc.text("Description", col.desc, startY, { width: 190 });

  doc.moveDown(1);
  doc.moveTo(40, doc.y).lineTo(555, doc.y).stroke();
  doc.moveDown(0.5);

  // Table rows
  doc.font("Helvetica").fontSize(9);

  rows.forEach((r) => {
    if (doc.y > 720) doc.addPage();

    const rowY = doc.y;
    const descText = safeText(r.description);

    const descHeight = doc.heightOfString(descText, { width: 185 });
    const rowHeight = Math.max(18, descHeight);

    doc.text(formatDate(r.punch_date), col.date, rowY, { width: 60 });
    doc.text(`T-${r.punch_id}`, col.task, rowY, { width: 50 });
    doc.text(formatTime(r.punch_in), col.in, rowY, { width: 50 });
    doc.text(formatTime(r.punch_out), col.out, rowY, { width: 50 });
    doc.text(safeDecimal(r.session_hours), col.hrs, rowY, { width: 45 });

    doc.text(descText, col.desc, rowY, { width: 185, align: "left" });

    doc.y = rowY + rowHeight + 6;
  });

  // Footer
  doc.moveDown(1);
  doc.fontSize(9)
     .fillColor("gray")
     .text(
       `Generated on ${new Date().toLocaleString("en-IN")}`,
       { align: "right" }
     );

  doc.end();
}

export { generateDetailedMonthlyPDF };
