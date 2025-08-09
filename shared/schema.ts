import { sql } from "drizzle-orm";
import { pgTable, text, varchar, json, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const formSubmissions = pgTable("form_submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  // Screen 1 - Profile
  buyerPersona: text("buyer_persona").notNull(),
  eventType: text("event_type").notNull(),
  sectors: json("sectors").$type<string[]>().notNull(),
  monthlyProjects: text("monthly_projects").notNull(),
  // Screen 2 - Needs
  budget: text("budget").notNull(),
  activationTypes: json("activation_types").$type<string[]>().notNull(),
  painPoints: json("pain_points").$type<string[]>().notNull(),
  // Screen 3 - Contact
  name: text("name").notNull(),
  company: text("company").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  preferredChannel: text("preferred_channel").notNull(),
  newsletter: text("newsletter"),
  // AI Generated Ideas
  aiIdeas: json("ai_ideas").$type<any>(),
  // Metadata
  submittedAt: timestamp("submitted_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertFormSubmissionSchema = createInsertSchema(formSubmissions).omit({
  id: true,
  submittedAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type FormSubmission = typeof formSubmissions.$inferSelect;
export type InsertFormSubmission = z.infer<typeof insertFormSubmissionSchema>;
