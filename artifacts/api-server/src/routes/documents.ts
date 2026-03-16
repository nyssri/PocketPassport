import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { documentsTable } from "@workspace/db/schema";
import { eq, and } from "drizzle-orm";
import {
  GetTripDocumentsParams,
  CreateDocumentParams,
  CreateDocumentBody,
  UpdateDocumentParams,
  UpdateDocumentBody,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/trips/:tripId/documents", async (req, res) => {
  const { tripId } = GetTripDocumentsParams.parse({ tripId: req.params.tripId });
  const documents = await db.select().from(documentsTable).where(eq(documentsTable.tripId, tripId));
  const result = documents.map((d) => ({
    id: d.id,
    tripId: d.tripId,
    title: d.title,
    category: d.category,
    completed: d.completed,
    statusLabel: d.statusLabel ?? undefined,
    statusType: d.statusType ?? undefined,
  }));
  res.json(result);
});

router.post("/trips/:tripId/documents", async (req, res) => {
  const { tripId } = CreateDocumentParams.parse({ tripId: req.params.tripId });
  const data = CreateDocumentBody.parse(req.body);
  const [doc] = await db.insert(documentsTable).values({
    tripId,
    title: data.title,
    category: data.category,
    statusLabel: data.statusLabel,
    statusType: data.statusType,
  }).returning();
  res.status(201).json({
    id: doc.id,
    tripId: doc.tripId,
    title: doc.title,
    category: doc.category,
    completed: doc.completed,
    statusLabel: doc.statusLabel ?? undefined,
    statusType: doc.statusType ?? undefined,
  });
});

router.patch("/trips/:tripId/documents/:documentId", async (req, res) => {
  const { tripId, documentId } = UpdateDocumentParams.parse({
    tripId: req.params.tripId,
    documentId: req.params.documentId,
  });
  const data = UpdateDocumentBody.parse(req.body);

  const updates: Record<string, unknown> = {};
  if (data.completed !== undefined) updates.completed = data.completed;
  if (data.statusLabel !== undefined) updates.statusLabel = data.statusLabel;
  if (data.statusType !== undefined) updates.statusType = data.statusType;

  const [doc] = await db.update(documentsTable)
    .set(updates)
    .where(and(eq(documentsTable.id, documentId), eq(documentsTable.tripId, tripId)))
    .returning();

  if (!doc) {
    res.status(404).json({ error: "Document not found" });
    return;
  }

  res.json({
    id: doc.id,
    tripId: doc.tripId,
    title: doc.title,
    category: doc.category,
    completed: doc.completed,
    statusLabel: doc.statusLabel ?? undefined,
    statusType: doc.statusType ?? undefined,
  });
});

export default router;
