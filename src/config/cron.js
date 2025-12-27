import cron from "node-cron";
import prisma from "./database.js";

/**
 * Auto Punch-Out Cron
 * Runs every day at 11:30 PM
 */
cron.schedule("30 23 * * *", async () => {
  try {
    console.log("⏰ Auto punch-out cron started (11:30 PM)");

    const now = new Date();

    // Find all ACTIVE punches
    const activePunches = await prisma.timesheet_punch.findMany({
      where: {
        status: "ACTIVE",
        punch_out: null,
      },
    });

    let closedCount = 0;

    for (const punch of activePunches) {
      // 🔥 Set punch_out to SAME DAY 11:30 PM
      const autoOutTime = new Date(punch.punch_in);
      autoOutTime.setHours(23, 30, 0, 0);

      // Safety: avoid negative session hours
      let sessionHours = 0;
      if (autoOutTime > punch.punch_in) {
        sessionHours =
          (autoOutTime - new Date(punch.punch_in)) / (1000 * 60 * 60);
        sessionHours = Math.min(Number(sessionHours.toFixed(2)), 16);
      }

      await prisma.timesheet_punch.update({
        where: { punch_id: punch.punch_id },
        data: {
          punch_out: autoOutTime,
          session_hours: sessionHours, // audit purpose only
          auto_closed: true,           // 🔥 KEY
          status: "CLOSED",
        },
      });

      closedCount++;
    }

    console.log(`Auto punch-out completed. Closed: ${closedCount}`);
  } catch (err) {
    console.error("Auto punch-out cron failed:", err);
  }
});