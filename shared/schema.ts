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
  contactInfo: json("contact_info").$type<{
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    company: string;
    jobTitle?: string;
  }>().notNull(),
  companyProfile: json("company_profile").$type<{
    businessFocus: string;
    companySize: string;
    industry?: string;
    website?: string;
  }>().notNull(),
  projectRequirements: json("project_requirements").$type<{
    clientSectors: string[];
    budget: string;
    projectDescription?: string;
  }>().notNull(),
  preferences: json("preferences").$type<{
    painPoints: string[];
    priorities: Record<string, string>;
    contactPreference: string;
  }>().notNull(),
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
