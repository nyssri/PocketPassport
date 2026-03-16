import { pgTable, text, serial, integer, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const tripStatusEnum = pgEnum("trip_status", ["planning", "active", "completed"]);

export const tripsTable = pgTable("trips", {
  id: serial("id").primaryKey(),
  destination: text("destination").notNull(),
  country: text("country").notNull(),
  startDate: text("start_date").notNull(),
  endDate: text("end_date").notNull(),
  imageUrl: text("image_url"),
  status: tripStatusEnum("status").notNull().default("planning"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertTripSchema = createInsertSchema(tripsTable).omit({ id: true, createdAt: true });
export type InsertTrip = z.infer<typeof insertTripSchema>;
export type Trip = typeof tripsTable.$inferSelect;
