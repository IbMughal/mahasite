import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertAppointmentRequestSchema } from "@shared/schema";
import { fromError } from "zod-validation-error";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Create appointment request
  app.post("/api/appointments", async (req, res) => {
    try {
      const result = insertAppointmentRequestSchema.safeParse(req.body);
      
      if (!result.success) {
        const validationError = fromError(result.error);
        return res.status(400).json({ 
          message: validationError.toString() 
        });
      }

      const appointment = await storage.createAppointmentRequest(result.data);
      
      return res.status(201).json(appointment);
    } catch (error) {
      console.error("Error creating appointment request:", error);
      return res.status(500).json({ 
        message: "Failed to submit appointment request" 
      });
    }
  });

  // Get all appointment requests (for admin purposes)
  app.get("/api/appointments", async (_req, res) => {
    try {
      const appointments = await storage.getAppointmentRequests();
      return res.json(appointments);
    } catch (error) {
      console.error("Error fetching appointments:", error);
      return res.status(500).json({ 
        message: "Failed to fetch appointments" 
      });
    }
  });

  return httpServer;
}
