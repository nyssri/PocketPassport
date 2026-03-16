import { Router, type IRouter } from "express";
import healthRouter from "./health";
import tripsRouter from "./trips";
import activitiesRouter from "./activities";
import documentsRouter from "./documents";
import currencyRouter from "./currency";
import chatRouter from "./chat";
import neighborhoodsRouter from "./neighborhoods";

const router: IRouter = Router();

router.use(healthRouter);
router.use(tripsRouter);
router.use(activitiesRouter);
router.use(documentsRouter);
router.use(currencyRouter);
router.use(chatRouter);
router.use(neighborhoodsRouter);

export default router;
