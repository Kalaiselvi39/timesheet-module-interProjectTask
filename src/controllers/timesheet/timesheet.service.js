
import prisma from "../../config/database.js";

const isCompanyHoliday = async (date = new Date()) => {
  try {
    const baseUrl = process.env.HOLIDAY_API_URL;
    if (!baseUrl) throw new Error("HOLIDAY_API_URL not configured");

    const d = date.toISOString().split("T")[0];

    const url = new URL(baseUrl);
    url.searchParams.set("date", d);

    const res = await fetch(url.toString());

    if (!res.ok) {
      throw new Error(`Holiday API failed: ${res.status}`);
    }

    const data = await res.json();
    return data?.isHoliday === true;

  } catch (error) {
    console.error("isCompanyHoliday error:", error.message);
    return false;
  }
};

const isEmployeeOnLeave = async (empId, date) => {
  const baseUrl = process.env.LEAVE_API_URL;
  if (!baseUrl) throw new Error("LEAVE_API_URL not configured");

  const d = date.toISOString().split("T")[0];

  const url = new URL(baseUrl);
  url.searchParams.set("emp_id", empId);
  url.searchParams.set("date", d);

  const res = await fetch(url.toString());
  if (!res.ok) throw new Error("Leave API failed");

  const data = await res.json();
  return data.onLeave === true;
};

const normalizeDate = (date) =>
  new Date(date.toISOString().split("T")[0]);

const calculateSessionHours = (start, end) => {
  console.log(start+""+end);
  if (end <= start) return 0;
  const hours = (end - start) / (1000 * 60 * 60);
  return Math.min(Number(hours.toFixed(2)), 16);
};

export const punchIn = async (empId) => {
  const now = new Date();
  const workDate = normalizeDate(now);

  if (await isCompanyHoliday()) {
    throw new Error("Today is a company holiday. Punch-in not allowed.");
  }

  if (await isEmployeeOnLeave(empId, workDate)) {
    throw new Error("You are on approved leave today. Punch-in not allowed.");
  }

  if (now.getHours() < 8) {
    throw new Error("Punch-in allowed only after 08:00 AM");
  }

  const activePunch = await prisma.timesheet_punch.findFirst({
    where: {
      emp_id: empId,
      punch_out: null,
      status: "ACTIVE",
    },
  });

  if (activePunch) {
    throw new Error("Already punched in. Please punch out first.");
  }

  return prisma.$transaction(async (tx) => {
    const punch = await tx.timesheet_punch.create({
      data: {
        emp_id: empId,
        punch_date: workDate,
        punch_in: now,
        status: "ACTIVE",
        auto_closed: false,
        task_id: "BD/JS001",
      },
    });

    await tx.workedhours.upsert({
      where: {
        emp_id_date: {
          emp_id: empId,
          date: workDate,
        },
      },
      update: {},
      create: {
        emp_id: empId,
        date: workDate,
        worked_hours: 0,
      },
    });

    return punch;
  });
};

export const punchOut = async ({ emp_id, description }) => {
  const now = new Date();
  const workDate = normalizeDate(now);


  const activePunch = await prisma.timesheet_punch.findFirst({
    where: {
      emp_id,
      punch_out: null,
      status: "ACTIVE",
    },
  });

  if (!activePunch) {
    throw new Error("No active punch-in found");
  }

  const sessionHours = calculateSessionHours(
    activePunch.punch_in,
    now
  );

  return prisma.$transaction(async (tx) => {
    await tx.timesheet_punch.update({
      where: { punch_id: activePunch.punch_id },
      data: {
        punch_out: now,
        session_hours: sessionHours,
        description,
        auto_closed: false,
        status: "CLOSED",
      },
    });

    await tx.workedhours.upsert({
      where: {
        emp_id_date: {
          emp_id,
          date: normalizeDate(activePunch.punch_in),
        },
      },
      update: {
        worked_hours: { increment: sessionHours },
        updated_on: now,
      },
      create: {
        emp_id,
        date: normalizeDate(activePunch.punch_in),
        worked_hours: sessionHours,
        created_on: now,
      },
    });

    return { sessionHours };
  });
};


export const autoPunchOut = async () => {
  const now = new Date();

  const h = now.getHours();
  const m = now.getMinutes();

  if (h < 23 || (h === 20 && m < 15)) {
    return { message: "Auto punch-out not triggered yet" };
  }

  const activePunches = await prisma.timesheet_punch.findMany({
    where: {
      punch_out: null,
      status: "ACTIVE",
    },
  });

  let closed = 0;

  for (const punch of activePunches) {
    const autoOutTime = new Date(punch.punch_in);
    autoOutTime.setHours(20, 15, 0, 0);

    const sessionHours = calculateSessionHours(
      new Date(punch.punch_in),
      autoOutTime
    );

    await prisma.timesheet_punch.update({
      where: { punch_id: punch.punch_id },
      data: {
        punch_out: autoOutTime,
        session_hours: sessionHours, 
        auto_closed: true,          
        status: "CLOSED",
      },
    });

    closed++;
  }

  return {
    closedSessions: closed,
    note: "Auto punch-out applied. Worked hours not counted.",
  };
};

export const getByDate = async (empId, date) =>
  prisma.timesheet_punch.findMany({
    where: {
      emp_id: empId,
      punch_date: normalizeDate(new Date(date)),
    },
    orderBy: { punch_in: "asc" },
  });

export const getAll = async () =>
  prisma.timesheet_punch.findMany({
    orderBy: { created_on: "desc" },
  });
