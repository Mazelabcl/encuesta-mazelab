import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertFormSubmissionSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Form submission endpoint
  app.post("/api/form-submissions", async (req, res, next) => {
    try {
      const validatedData = insertFormSubmissionSchema.parse(req.body);
      const submission = await storage.createFormSubmission(validatedData);
      res.json({ success: true, submissionId: submission.id });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          message: "Validation error", 
          errors: error.errors 
        });
      } else {
        next(error);
      }
    }
  });

  // Get all submissions (for admin purposes)
  app.get("/api/form-submissions", async (req, res, next) => {
    try {
      const submissions = await storage.getAllFormSubmissions();
      res.json(submissions);
    } catch (error) {
      next(error);
    }
  });

  // Get specific submission
  app.get("/api/form-submission/:id", async (req, res, next) => {
    try {
      const { id } = req.params;
      const submission = await storage.getFormSubmission(id);
      
      if (!submission) {
        res.status(404).json({ message: "Submission not found" });
        return;
      }
      
      res.json(submission);
    } catch (error) {
      next(error);
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
