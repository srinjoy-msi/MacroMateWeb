import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { mealEntrySchema, macroRequirementsSchema } from "@shared/schema";
import { randomUUID } from "crypto";

// Simple session management using cookies
function getSessionId(req: Express.Request): string {
  let sessionId = req.cookies?.sessionId;
  if (!sessionId) {
    sessionId = randomUUID();
  }
  return sessionId;
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Food search endpoint
  app.get("/api/foods/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      
      if (!query || query.length < 3) {
        return res.json([]);
      }

      const foods = await storage.searchFoods(query);
      res.json(foods);
    } catch (error) {
      console.error("Error searching foods:", error);
      res.status(500).json({ error: "Failed to search foods" });
    }
  });

  // Get all foods endpoint
  app.get("/api/foods", async (_req, res) => {
    try {
      const foods = await storage.getAllFoods();
      res.json(foods);
    } catch (error) {
      console.error("Error getting foods:", error);
      res.status(500).json({ error: "Failed to get foods" });
    }
  });

  // Get food by ID endpoint
  app.get("/api/foods/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const food = await storage.getFoodById(id);
      
      if (!food) {
        return res.status(404).json({ error: "Food not found" });
      }

      res.json(food);
    } catch (error) {
      console.error("Error getting food:", error);
      res.status(500).json({ error: "Failed to get food" });
    }
  });

  // Meal endpoints
  app.get("/api/meals/today", async (req, res) => {
    try {
      const sessionId = getSessionId(req);
      res.cookie('sessionId', sessionId, { httpOnly: true, maxAge: 30 * 24 * 60 * 60 * 1000 });
      
      const meals = await storage.getTodaysMeals(sessionId);
      res.json(meals);
    } catch (error) {
      console.error("Error getting meals:", error);
      res.status(500).json({ error: "Failed to get meals" });
    }
  });

  app.post("/api/meals", async (req, res) => {
    try {
      const sessionId = getSessionId(req);
      res.cookie('sessionId', sessionId, { httpOnly: true, maxAge: 30 * 24 * 60 * 60 * 1000 });
      
      // Generate ID and date on the server side
      const mealData = {
        ...req.body,
        id: randomUUID(),
        date: req.body.date || new Date().toISOString().split('T')[0],
      };
      
      const validatedMeal = mealEntrySchema.parse(mealData);
      const meal = await storage.addMeal(sessionId, validatedMeal);
      res.json(meal);
    } catch (error) {
      console.error("Error adding meal:", error);
      res.status(400).json({ error: "Failed to add meal" });
    }
  });

  app.delete("/api/meals/:id", async (req, res) => {
    try {
      const sessionId = getSessionId(req);
      const { id } = req.params;
      
      const success = await storage.removeMeal(sessionId, id);
      if (!success) {
        return res.status(404).json({ error: "Meal not found" });
      }
      
      res.json({ success: true });
    } catch (error) {
      console.error("Error removing meal:", error);
      res.status(500).json({ error: "Failed to remove meal" });
    }
  });

  // Macro requirements endpoints
  app.get("/api/requirements", async (req, res) => {
    try {
      const sessionId = getSessionId(req);
      res.cookie('sessionId', sessionId, { httpOnly: true, maxAge: 30 * 24 * 60 * 60 * 1000 });
      
      const requirements = await storage.getMacroRequirements(sessionId);
      res.json(requirements || null);
    } catch (error) {
      console.error("Error getting requirements:", error);
      res.status(500).json({ error: "Failed to get requirements" });
    }
  });

  app.post("/api/requirements", async (req, res) => {
    try {
      const sessionId = getSessionId(req);
      res.cookie('sessionId', sessionId, { httpOnly: true, maxAge: 30 * 24 * 60 * 60 * 1000 });
      
      const validatedRequirements = macroRequirementsSchema.parse(req.body);
      const requirements = await storage.saveMacroRequirements(sessionId, validatedRequirements);
      res.json(requirements);
    } catch (error) {
      console.error("Error saving requirements:", error);
      res.status(400).json({ error: "Failed to save requirements" });
    }
  });

  // Goals endpoints
  app.get("/api/goals/current", async (req, res) => {
    try {
      const sessionId = getSessionId(req);
      res.cookie('sessionId', sessionId, { httpOnly: true, maxAge: 30 * 24 * 60 * 60 * 1000 });
      
      const goal = await storage.getCurrentGoal(sessionId);
      res.json(goal || null);
    } catch (error) {
      console.error("Error getting goal:", error);
      res.status(500).json({ error: "Failed to get goal" });
    }
  });

  app.post("/api/goals", async (req, res) => {
    try {
      const sessionId = getSessionId(req);
      res.cookie('sessionId', sessionId, { httpOnly: true, maxAge: 30 * 24 * 60 * 60 * 1000 });
      
      const goal = await storage.saveGoal(sessionId, req.body);
      res.json(goal);
    } catch (error) {
      console.error("Error saving goal:", error);
      res.status(400).json({ error: "Failed to save goal" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
