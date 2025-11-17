import { UserPreferences, MacroRequirements, MealEntry, Goal } from "@shared/schema";

const STORAGE_KEY = "macromate_preferences";

export function getUserPreferences(): UserPreferences {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return getDefaultPreferences();
    }
  }
  return getDefaultPreferences();
}

export function saveUserPreferences(preferences: UserPreferences): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
}

export function saveMacroRequirements(requirements: MacroRequirements): void {
  const prefs = getUserPreferences();
  prefs.macroRequirements = requirements;
  saveUserPreferences(prefs);
}

export function addMealEntry(meal: MealEntry): void {
  const prefs = getUserPreferences();
  const today = new Date().toISOString().split('T')[0];
  
  if (!prefs.mealHistory[today]) {
    prefs.mealHistory[today] = [];
  }
  
  prefs.mealHistory[today].push(meal);
  prefs.todaysMeals = prefs.mealHistory[today];
  saveUserPreferences(prefs);
}

export function removeMealEntry(mealId: string): void {
  const prefs = getUserPreferences();
  const today = new Date().toISOString().split('T')[0];
  
  if (prefs.mealHistory[today]) {
    prefs.mealHistory[today] = prefs.mealHistory[today].filter(m => m.id !== mealId);
    prefs.todaysMeals = prefs.mealHistory[today];
    saveUserPreferences(prefs);
  }
}

export function saveCurrentGoal(goal: Goal): void {
  const prefs = getUserPreferences();
  prefs.currentGoal = goal;
  prefs.macroRequirements = goal.macroTargets;
  saveUserPreferences(prefs);
}

export function getTodaysMeals(): MealEntry[] {
  const prefs = getUserPreferences();
  const today = new Date().toISOString().split('T')[0];
  return prefs.mealHistory[today] || [];
}

export function getMealHistory(): Record<string, MealEntry[]> {
  const prefs = getUserPreferences();
  return prefs.mealHistory;
}

function getDefaultPreferences(): UserPreferences {
  return {
    todaysMeals: [],
    mealHistory: {},
  };
}
