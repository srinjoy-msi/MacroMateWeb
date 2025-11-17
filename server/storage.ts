import { type User, type InsertUser, type FoodItem, type MealEntry, type MacroRequirements, type Goal } from "@shared/schema";
import { randomUUID } from "crypto";
import { foodDatabase } from "./foodDatabase";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllFoods(): Promise<FoodItem[]>;
  searchFoods(query: string): Promise<FoodItem[]>;
  getFoodById(id: string): Promise<FoodItem | undefined>;
  
  getTodaysMeals(sessionId: string): Promise<MealEntry[]>;
  addMeal(sessionId: string, meal: MealEntry): Promise<MealEntry>;
  removeMeal(sessionId: string, mealId: string): Promise<boolean>;
  
  getMacroRequirements(sessionId: string): Promise<MacroRequirements | undefined>;
  saveMacroRequirements(sessionId: string, requirements: MacroRequirements): Promise<MacroRequirements>;
  
  getCurrentGoal(sessionId: string): Promise<Goal | undefined>;
  saveGoal(sessionId: string, goal: Goal): Promise<Goal>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private foods: FoodItem[];
  private meals: Map<string, MealEntry[]>; // sessionId -> meals
  private macroRequirements: Map<string, MacroRequirements>; // sessionId -> requirements
  private goals: Map<string, Goal>; // sessionId -> goal

  constructor() {
    this.users = new Map();
    this.foods = foodDatabase;
    this.meals = new Map();
    this.macroRequirements = new Map();
    this.goals = new Map();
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

  async getAllFoods(): Promise<FoodItem[]> {
    return this.foods;
  }

  async searchFoods(query: string): Promise<FoodItem[]> {
    const lowerQuery = query.toLowerCase();
    return this.foods.filter((food) =>
      food.name.toLowerCase().includes(lowerQuery) ||
      food.category.toLowerCase().includes(lowerQuery)
    );
  }

  async getFoodById(id: string): Promise<FoodItem | undefined> {
    return this.foods.find((food) => food.id === id);
  }

  async getTodaysMeals(sessionId: string): Promise<MealEntry[]> {
    const today = new Date().toISOString().split('T')[0];
    const allMeals = this.meals.get(sessionId) || [];
    return allMeals.filter(meal => meal.date === today);
  }

  async addMeal(sessionId: string, meal: MealEntry): Promise<MealEntry> {
    const sessionMeals = this.meals.get(sessionId) || [];
    sessionMeals.push(meal);
    this.meals.set(sessionId, sessionMeals);
    return meal;
  }

  async removeMeal(sessionId: string, mealId: string): Promise<boolean> {
    const sessionMeals = this.meals.get(sessionId) || [];
    const filtered = sessionMeals.filter(m => m.id !== mealId);
    if (filtered.length === sessionMeals.length) {
      return false;
    }
    this.meals.set(sessionId, filtered);
    return true;
  }

  async getMacroRequirements(sessionId: string): Promise<MacroRequirements | undefined> {
    return this.macroRequirements.get(sessionId);
  }

  async saveMacroRequirements(sessionId: string, requirements: MacroRequirements): Promise<MacroRequirements> {
    this.macroRequirements.set(sessionId, requirements);
    return requirements;
  }

  async getCurrentGoal(sessionId: string): Promise<Goal | undefined> {
    return this.goals.get(sessionId);
  }

  async saveGoal(sessionId: string, goal: Goal): Promise<Goal> {
    this.goals.set(sessionId, goal);
    return goal;
  }
}

export const storage = new MemStorage();
