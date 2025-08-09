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
  // Contact Info
  nombre: text("nombre").notNull(),
  empresa: text("empresa").notNull(),
  email: text("email").notNull(),
  celular: text("celular").notNull(),
  // Company Profile
  companyFocus: json("company_focus").$type<string[]>().notNull(),
  companySize: json("company_size").$type<string[]>().notNull(),
  // Project Requirements
  clientSectors: json("client_sectors").$type<string[]>().notNull(),
  monthlyProjects: text("monthly_projects").notNull(),
  budgetRange: text("budget_range").notNull(),
  peakMonths: json("peak_months").$type<string[]>().notNull(),
  activationType: json("activation_type").$type<string[]>().notNull(),
  // Preferences
  painPoints: json("pain_points").$type<string[]>().notNull(),
  providerPriorities: json("provider_priorities").$type<string[]>().notNull(),
  upcomingProjects: text("upcoming_projects"),
  switchReasons: json("switch_reasons").$type<string[]>(),
  communicationChannel: text("communication_channel").notNull(),
  bestTimeToContact: text("best_time_to_contact").notNull(),
  newsletter: text("newsletter").notNull(),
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
