import { type User, type InsertUser, type FormSubmission, type InsertFormSubmission } from "@shared/schema";
import { users, formSubmissions } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createFormSubmission(submission: InsertFormSubmission): Promise<FormSubmission>;
  getFormSubmission(id: string): Promise<FormSubmission | undefined>;
  getAllFormSubmissions(): Promise<FormSubmission[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createFormSubmission(submission: InsertFormSubmission): Promise<FormSubmission> {
    try {
      const [created] = await db
        .insert(formSubmissions)
        .values(submission)
        .returning();
      return created;
    } catch (error) {
      console.error('Database error:', error);
      throw new Error('Failed to save form submission');
    }
  }

  async getFormSubmission(id: string): Promise<FormSubmission | undefined> {
    const [submission] = await db.select().from(formSubmissions).where(eq(formSubmissions.id, id));
    return submission || undefined;
  }

  async getAllFormSubmissions(): Promise<FormSubmission[]> {
    return await db.select().from(formSubmissions);
  }
}

export const storage = new DatabaseStorage();
