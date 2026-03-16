import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { neighborhoodsTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

function stripNulls(obj: Record<string, unknown>): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(obj)) {
    if (value !== null) {
      result[key] = value;
    }
  }
  return result;
}

router.get("/trips/:tripId/neighborhoods", async (req, res) => {
  const tripId = parseInt(req.params.tripId, 10);
  if (isNaN(tripId)) {
    res.status(400).json({ error: "Invalid trip ID" });
    return;
  }

  const neighborhoods = await db
    .select()
    .from(neighborhoodsTable)
    .where(eq(neighborhoodsTable.tripId, tripId));

  res.json(neighborhoods.map(n => stripNulls(n as unknown as Record<string, unknown>)));
});

export default router;
