import { pgTable, text, serial, integer, boolean, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { tripsTable } from "./trips";

export const documentCategoryEnum = pgEnum("document_category", ["visa", "vaccination", "insurance", "booking", "other"]);
export const documentStatusTypeEnum = pgEnum("document_status_type", ["success", "warning", "info", "neutral"]);

export const documentsTable = pgTable("documents", {
  id: serial("id").primaryKey(),
  tripId: integer("trip_id").notNull().references(() => tripsTable.id),
  title: text("title").notNull(),
  category: documentCategoryEnum("category").notNull(),
  completed: boolean("completed").notNull().default(false),
  statusLabel: text("status_label"),
  statusType: documentStatusTypeEnum("status_type"),
});

export const insertDocumentSchema = createInsertSchema(documentsTable).omit({ id: true });
export type InsertDocument = z.infer<typeof insertDocumentSchema>;
export type Document = typeof documentsTable.$inferSelect;
