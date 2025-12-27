
import express from "express";

import {
  punchIn,
  punchOut,
  getTimesheetByDate,
  getAllTimesheets,
  autoPunchOut
} from "./timesheet.controller.js";

const router = express.Router();

router.post("/punch-in/:emp_id", punchIn);
router.post("/punch-out/:emp_id", punchOut);

router.get("/:date", getTimesheetByDate);

router.get("/", getAllTimesheets);

router.post("/auto-punch-out", autoPunchOut);

export default router;
