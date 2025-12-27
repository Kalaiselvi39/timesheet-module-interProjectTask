import { Router } from "express";
import { downloadMonthlyReport } from "../controllers/reportController.js";

const router = Router();

router.get("/monthly/:empId/:year/:month", downloadMonthlyReport);

export default router;
