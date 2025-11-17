import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Food Item Schema
export interface FoodItem {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  fiber: number;
  servingSize: number;
  servingUnit: string;
  category: string;
}

// User Macro Requirements
export interface MacroRequirements {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  fiber: number;
}

// Meal Entry
export interface MealEntry {
  id: string;
  foodId: string;
  foodName: string;
  quantity: number;
  servingUnit: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  fiber: number;
  date: string;
}

// Goal/Plan Type
export interface Goal {
  id: string;
  name: string;
  type: 'weight-loss' | 'muscle-gain' | 'maintenance';
  description: string;
  macroTargets: MacroRequirements;
  mealPlan?: MealPlanDay[];
}

export interface MealPlanDay {
  day: string;
  meals: {
    name: string;
    foods: string[];
  }[];
}

// User Preferences (for localStorage)
export interface UserPreferences {
  macroRequirements?: MacroRequirements;
  currentGoal?: Goal;
  todaysMeals: MealEntry[];
  mealHistory: Record<string, MealEntry[]>;
}

// Zod Schemas for validation
export const macroRequirementsSchema = z.object({
  calories: z.number().min(0),
  protein: z.number().min(0),
  carbs: z.number().min(0),
  fats: z.number().min(0),
  fiber: z.number().min(0),
});

export const mealEntrySchema = z.object({
  id: z.string(),
  foodId: z.string(),
  foodName: z.string(),
  quantity: z.number().positive(),
  servingUnit: z.string(),
  calories: z.number().min(0),
  protein: z.number().min(0),
  carbs: z.number().min(0),
  fats: z.number().min(0),
  fiber: z.number().min(0),
  date: z.string(),
});

export type MacroRequirementsInput = z.infer<typeof macroRequirementsSchema>;
export type MealEntryInput = z.infer<typeof mealEntrySchema>;
