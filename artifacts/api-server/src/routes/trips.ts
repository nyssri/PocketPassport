import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { tripsTable, activitiesTable, documentsTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import {
  CreateTripBody,
  GetTripParams,
  GetTripsResponse,
  GetTripResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

function computeTripFields(trip: typeof tripsTable.$inferSelect) {
  const start = new Date(trip.startDate);
  const end = new Date(trip.endDate);
  const now = new Date();
  const totalDays = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  const daysPassed = Math.ceil((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  const currentDay = Math.max(1, Math.min(daysPassed, totalDays));
  const progressPercent = Math.round((currentDay / totalDays) * 100);

  return {
    id: trip.id,
    destination: trip.destination,
    country: trip.country,
    startDate: trip.startDate,
    endDate: trip.endDate,
    imageUrl: trip.imageUrl ?? undefined,
    totalDays,
    currentDay,
    progressPercent,
    photoCount: Math.floor(Math.random() * 50) + 200,
    status: trip.status,
    weather: {
      condition: "Partly Cloudy",
      temperature: 18,
      feelsLike: 16,
      humidity: 58,
      icon: "cloud-sun",
    },
  };
}

router.get("/trips", async (_req, res) => {
  const trips = await db.select().from(tripsTable);
  const result = trips.map(computeTripFields);
  res.json(GetTripsResponse.parse(result));
});

router.get("/trips/:tripId", async (req, res) => {
  const { tripId } = GetTripParams.parse({ tripId: req.params.tripId });
  const [trip] = await db.select().from(tripsTable).where(eq(tripsTable.id, tripId));
  if (!trip) {
    res.status(404).json({ error: "Trip not found" });
    return;
  }
  res.json(GetTripResponse.parse(computeTripFields(trip)));
});

router.post("/trips", async (req, res) => {
  const data = CreateTripBody.parse(req.body);
  const [trip] = await db.insert(tripsTable).values({
    destination: data.destination,
    country: data.country,
    startDate: data.startDate,
    endDate: data.endDate,
    imageUrl: data.imageUrl,
  }).returning();
  res.status(201).json(computeTripFields(trip));
});

export default router;
