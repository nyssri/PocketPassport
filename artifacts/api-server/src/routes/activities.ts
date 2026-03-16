import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { activitiesTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import {
  GetTripActivitiesParams,
  CreateActivityParams,
  CreateActivityBody,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/trips/:tripId/activities", async (req, res) => {
  const { tripId } = GetTripActivitiesParams.parse({ tripId: req.params.tripId });
  const activities = await db.select().from(activitiesTable).where(eq(activitiesTable.tripId, tripId));
  const result = activities.map((a) => ({
    id: a.id,
    tripId: a.tripId,
    title: a.title,
    date: a.date,
    startTime: a.startTime,
    endTime: a.endTime,
    location: a.location ?? undefined,
    description: a.description ?? undefined,
    status: a.status,
    dayNumber: a.dayNumber ?? undefined,
  }));
  res.json(result);
});

router.post("/trips/:tripId/activities", async (req, res) => {
  const { tripId } = CreateActivityParams.parse({ tripId: req.params.tripId });
  const data = CreateActivityBody.parse(req.body);
  const [activity] = await db.insert(activitiesTable).values({
    tripId,
    title: data.title,
    date: data.date,
    startTime: data.startTime,
    endTime: data.endTime,
    location: data.location,
    description: data.description,
  }).returning();
  res.status(201).json({
    id: activity.id,
    tripId: activity.tripId,
    title: activity.title,
    date: activity.date,
    startTime: activity.startTime,
    endTime: activity.endTime,
    location: activity.location ?? undefined,
    description: activity.description ?? undefined,
    status: activity.status,
    dayNumber: activity.dayNumber ?? undefined,
  });
});

export default router;
