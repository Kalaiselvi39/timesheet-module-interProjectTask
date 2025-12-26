const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const getAdminFilteredTimesheets = async ({
  empIds,
  emp_id,
  task_id,
  start_date,
  end_date,
}) => {
  return prisma.timesheet_punch.findMany({
    where: {
      emp_id: emp_id ? emp_id : { in: empIds },
      task_id: task_id || undefined,
      punch_date: {
        gte: new Date(start_date),
        lte: new Date(end_date),
      },
    },
    orderBy: {
      punch_date: "asc",
    },
  });
};

module.exports = { getAdminFilteredTimesheets };
