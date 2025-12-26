const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const getTimesheetData = async (empId, year, month) => {
  const startDate = new Date(year, month - 1, 1);
  const endDate = new Date(year, month, 0);

  const rows = await prisma.timesheet_punch.findMany({
    where: {
      emp_id: empId,
      punch_date: {
        gte: startDate,
        lte: endDate,
      },
    },
    orderBy: { punch_date: "asc" },
  });

  return rows.map((r) => ({
    ...r,
    description:
      r.description && r.description.trim().length > 0
        ? r.description.trim()
        : "-",
  }));
};

module.exports = {
  getTimesheetData,
};
