import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const getAdminFilteredTimesheets = async ({
  emp_id,
  task_id,
  start_date,
  end_date,
}) => {
  const where = {};

  if (emp_id) {
    where.emp_id = emp_id;
  }

  if (task_id) {
    where.task_id = task_id;
  }

  if (start_date || end_date) {
    where.punch_date = {};
    if (start_date) where.punch_date.gte = new Date(start_date);
    if (end_date) where.punch_date.lte = new Date(end_date);
  }

  return prisma.timesheet_punch.findMany({
    where,
    orderBy: { punch_date: "asc" },
  });
};

export { getAdminFilteredTimesheets };
