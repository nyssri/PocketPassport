import { pgTable, text, serial, integer, real, jsonb } from "drizzle-orm/pg-core";
import { tripsTable } from "./trips";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const neighborhoodsTable = pgTable("neighborhoods", {
  id: serial("id").primaryKey(),
  tripId: integer("trip_id").notNull().references(() => tripsTable.id),
  name: text("name").notNull(),
  safetyRating: real("safety_rating").notNull(),
  safetyLabel: text("safety_label").notNull(),
  vibe: text("vibe").notNull(),
  vibeTags: jsonb("vibe_tags").$type<string[]>().notNull().default([]),
  bestFor: jsonb("best_for").$type<string[]>().notNull().default([]),
  nearbyAttractions: jsonb("nearby_attractions").$type<string[]>().notNull().default([]),
  stayPick: text("stay_pick"),
  stayPrice: text("stay_price"),
  stayType: text("stay_type"),
  highlight: text("highlight"),
  walkScore: integer("walk_score"),
  transitScore: integer("transit_score"),
  avgNightlyBudget: text("avg_nightly_budget"),
  colorTag: text("color_tag").default("bg-primary"),
});

export const insertNeighborhoodSchema = createInsertSchema(neighborhoodsTable).omit({ id: true });
export type InsertNeighborhood = z.infer<typeof insertNeighborhoodSchema>;
export type Neighborhood = typeof neighborhoodsTable.$inferSelect;
