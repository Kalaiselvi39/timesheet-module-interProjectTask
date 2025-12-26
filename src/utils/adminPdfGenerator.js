const PDFDocument = require("pdfkit");

function formatDate(date) {
  if (!date) return "-";

  if (typeof date === "string") {
    return date.split("T")[0];
  }

  const d = new Date(date);
  if (isNaN(d.getTime())) return "-";

  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatTime(time) {
  if (!time) return "-";

  if (typeof time === "string") {
    return time.includes(":") ? time.slice(11, 16) : time;
  }

  if (time instanceof Date && !isNaN(time.getTime())) {
    return time.toTimeString().slice(0, 5);
  }

  return "-";
}

function safeNumber(n) {
  const num = Number(n);
  return isNaN(num) ? "0.00" : num.toFixed(2);
}

function generateAdminTimesheetPDF(rows, headerInfo, res) {
  const doc = new PDFDocument({ size: "A4", margin: 40 });

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename=AdminTimesheet_${headerInfo.emp_id || "report"}.pdf`
  );

  doc.pipe(res);

  const startX = 40;
  const pageWidth = 555;
  const rowHeight = 24;

  const columns = [
    { key: "punch_date", header: "Date", width: 80, align: "center" },
    { key: "punch_in", header: "Punch In", width: 70, align: "center" },
    { key: "punch_out", header: "Punch Out", width: 70, align: "center" },
    { key: "session_hours", header: "Worked Hrs", width: 80, align: "center" },
    { key: "description", header: "Description", width: 255, align: "left" },
  ];

// Header
  function addHeader() {
    doc
      .font("Helvetica-Bold")
      .fontSize(18)
      .text("Admin Timesheet Report", { align: "center" })
      .moveDown(1);

    const labelX = 40;
    const valueX = 150;
    const gap = 18;
    const baseY = doc.y;

    doc.fontSize(12).font("Helvetica-Bold");
    doc.text("Employee ID", labelX, baseY);
    doc.text("Task ID", labelX, baseY + gap);
    doc.text("Start Date", labelX, baseY + gap * 2);
    doc.text("End Date", labelX, baseY + gap * 3);

    doc.font("Helvetica");
    doc.text(`: ${headerInfo.emp_id || "All"}`, valueX, baseY);
    doc.text(`: ${headerInfo.task_id || "All"}`, valueX, baseY + gap);
    doc.text(`: ${headerInfo.start_date || "-"}`, valueX, baseY + gap * 2);
    doc.text(`: ${headerInfo.end_date || "-"}`, valueX, baseY + gap * 3);

    doc.moveDown(2);

// Table header
    const y = doc.y;
    let x = startX;

    doc.font("Helvetica-Bold").fontSize(10);

    columns.forEach(col => {
      doc.text(col.header, x, y, {
        width: col.width,
        align: col.align,
      });
      x += col.width;
    });

    doc
      .moveTo(startX, y + 16)
      .lineTo(pageWidth, y + 16)
      .stroke();

    doc.moveDown(1);
    doc.font("Helvetica").fontSize(10);
  }

  addHeader();

  let yPosition = doc.y;


//Rows
  rows.forEach(row => {
    const descHeight = doc.heightOfString(row.description || "-", {
      width: columns[4].width,
    });

    const currentRowHeight = Math.max(rowHeight, descHeight + 6);

    if (yPosition + currentRowHeight > 780) {
      doc.addPage();
      addHeader();
      yPosition = doc.y;
    }

    let x = startX;

    columns.forEach(col => {
      let text = row[col.key] ?? "-";

      if (col.key === "punch_date") text = formatDate(text);
      if (col.key === "punch_in" || col.key === "punch_out") text = formatTime(text);
      if (col.key === "session_hours") text = safeNumber(text);

      doc.text(text, x, yPosition, {
        width: col.width,
        align: col.align,
      });

      x += col.width;
    });

    yPosition += currentRowHeight;
  });

  
 //Footer
  doc
    .fontSize(9)
    .fillColor("gray")
    .text(`Generated on ${new Date().toLocaleString("en-IN")}`, {
      align: "right",
    });

  doc.end();
}

module.exports = { generateAdminTimesheetPDF };
