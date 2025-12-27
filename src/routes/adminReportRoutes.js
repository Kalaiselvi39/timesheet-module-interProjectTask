import { Router } from "express";
import { adminFilterReport } from "../controllers/adminReportController.js";

const router = Router();

// JSON + PDF 
router.get("/timesheets/filter", adminFilterReport);
router.get("/timesheets/filter/pdf", adminFilterReport);

export default router;
