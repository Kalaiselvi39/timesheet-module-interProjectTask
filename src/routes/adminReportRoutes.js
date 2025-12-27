import { Router } from "express";
import { adminFilterReport } from "../controllers/adminReportController.js";

const router = Router();

// JSON + PDF (same data, different output)
router.get("/timesheets/filter", adminFilterReport);
router.get("/timesheets/filter/pdf", adminFilterReport);

export default router;
