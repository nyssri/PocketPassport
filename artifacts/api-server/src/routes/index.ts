import { Router, type IRouter } from "express";
import healthRouter from "./health";
import tripsRouter from "./trips";
import activitiesRouter from "./activities";
import documentsRouter from "./documents";
import currencyRouter from "./currency";
import chatRouter from "./chat";

const router: IRouter = Router();

router.use(healthRouter);
router.use(tripsRouter);
router.use(activitiesRouter);
router.use(documentsRouter);
router.use(currencyRouter);
router.use(chatRouter);

export default router;
