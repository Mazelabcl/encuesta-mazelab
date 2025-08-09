import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertFormSubmissionSchema } from "@shared/schema";
import { generateActivationIdeas } from "./openai";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Serve video files from attached_assets
  app.use('/attached_assets', (req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    next();
  });

  // Admin endpoints
  app.get("/api/admin/submissions", async (req, res) => {
    try {
      const submissions = await storage.getAllFormSubmissions();
      res.json(submissions);
    } catch (error) {
      console.error('Admin submissions error:', error);
      res.status(500).json({ message: "Error fetching submissions" });
    }
  });

  app.get("/api/admin/ai-config", async (req, res) => {
    try {
      const { getAIPrompt } = await import("./openai");
      res.json({
        prompt: getAIPrompt(),
        model: "gpt-4o",
        lastUpdated: new Date().toISOString()
      });
    } catch (error) {
      console.error('AI config error:', error);
      res.status(500).json({ message: "Error fetching AI config" });
    }
  });

  // Form submission endpoint
  app.post("/api/form-submissions", async (req, res, next) => {
    try {
      console.log('Received form data:', req.body);
      const validatedData = insertFormSubmissionSchema.parse(req.body);
      
      // Generate AI ideas based on form data
      const aiIdeas = await generateActivationIdeas(validatedData);
      
      // Add AI ideas to the submission
      const submissionWithAI = {
        ...validatedData,
        aiIdeas
      };
      
      const submission = await storage.createFormSubmission(submissionWithAI);
      res.json({ 
        success: true, 
        submissionId: submission.id,
        aiIdeas: aiIdeas.ideas 
      });
    } catch (error) {
      console.error('Form submission error:', error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          message: "Validation error", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({
          message: "Error al procesar el formulario",
          error: error instanceof Error ? error.message : "Unknown error"
        });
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
