import { type User, type InsertUser, type FormSubmission, type InsertFormSubmission } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createFormSubmission(submission: InsertFormSubmission): Promise<FormSubmission>;
  getFormSubmission(id: string): Promise<FormSubmission | undefined>;
  getAllFormSubmissions(): Promise<FormSubmission[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private formSubmissions: Map<string, FormSubmission>;

  constructor() {
    this.users = new Map();
    this.formSubmissions = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createFormSubmission(insertSubmission: InsertFormSubmission): Promise<FormSubmission> {
    const id = randomUUID();
    const submission: FormSubmission = {
      id,
      nombre: insertSubmission.nombre,
      empresa: insertSubmission.empresa,
      email: insertSubmission.email,
      celular: insertSubmission.celular,
      companyFocus: insertSubmission.companyFocus,
      companySize: insertSubmission.companySize,
      clientSectors: insertSubmission.clientSectors,
      monthlyProjects: insertSubmission.monthlyProjects,
      budgetRange: insertSubmission.budgetRange,
      peakMonths: insertSubmission.peakMonths,
      activationType: insertSubmission.activationType,
      painPoints: insertSubmission.painPoints,
      providerPriorities: insertSubmission.providerPriorities,
      upcomingProjects: insertSubmission.upcomingProjects,
      switchReasons: insertSubmission.switchReasons,
      communicationChannel: insertSubmission.communicationChannel,
      bestTimeToContact: insertSubmission.bestTimeToContact,
      newsletter: insertSubmission.newsletter,
      submittedAt: new Date(),
    };
    this.formSubmissions.set(id, submission);
    return submission;
  }

  async getFormSubmission(id: string): Promise<FormSubmission | undefined> {
    return this.formSubmissions.get(id);
  }

  async getAllFormSubmissions(): Promise<FormSubmission[]> {
    return Array.from(this.formSubmissions.values());
  }
}

export const storage = new MemStorage();
