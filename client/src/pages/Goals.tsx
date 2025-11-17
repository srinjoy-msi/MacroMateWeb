import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingDown, TrendingUp, Activity, Check } from "lucide-react";
import { Goal, MacroRequirements } from "@shared/schema";
import { saveCurrentGoal, getUserPreferences } from "@/lib/localStorage";
import { useToast } from "@/hooks/use-toast";

const goalTemplates: Goal[] = [
  {
    id: "weight-loss",
    name: "Weight Loss",
    type: "weight-loss",
    description: "Moderate calorie deficit with high protein to preserve muscle mass",
    macroTargets: {
      calories: 1800,
      protein: 140,
      carbs: 150,
      fats: 60,
      fiber: 30,
    },
    mealPlan: [
      {
        day: "Sample Day",
        meals: [
          {
            name: "Breakfast",
            foods: ["Greek yogurt with berries", "Almonds", "Green tea"],
          },
          {
            name: "Lunch",
            foods: ["Grilled chicken breast", "Mixed green salad", "Quinoa"],
          },
          {
            name: "Snack",
            foods: ["Apple", "Peanut butter"],
          },
          {
            name: "Dinner",
            foods: ["Baked salmon", "Roasted vegetables", "Brown rice"],
          },
        ],
      },
    ],
  },
  {
    id: "muscle-gain",
    name: "Muscle Gain",
    type: "muscle-gain",
    description: "Calorie surplus with high protein to support muscle growth",
    macroTargets: {
      calories: 2800,
      protein: 180,
      carbs: 350,
      fats: 80,
      fiber: 35,
    },
    mealPlan: [
      {
        day: "Sample Day",
        meals: [
          {
            name: "Breakfast",
            foods: ["Scrambled eggs", "Whole grain toast", "Oatmeal", "Banana"],
          },
          {
            name: "Mid-Morning Snack",
            foods: ["Protein shake", "Granola"],
          },
          {
            name: "Lunch",
            foods: ["Beef stir-fry", "Brown rice", "Mixed vegetables"],
          },
          {
            name: "Pre-Workout",
            foods: ["Rice cakes", "Honey", "Whey protein"],
          },
          {
            name: "Dinner",
            foods: ["Grilled chicken", "Sweet potato", "Broccoli"],
          },
          {
            name: "Evening Snack",
            foods: ["Cottage cheese", "Berries"],
          },
        ],
      },
    ],
  },
  {
    id: "maintenance",
    name: "Maintenance",
    type: "maintenance",
    description: "Balanced macros to maintain current weight and health",
    macroTargets: {
      calories: 2200,
      protein: 150,
      carbs: 250,
      fats: 70,
      fiber: 28,
    },
    mealPlan: [
      {
        day: "Sample Day",
        meals: [
          {
            name: "Breakfast",
            foods: ["Oatmeal with nuts", "Scrambled eggs", "Orange juice"],
          },
          {
            name: "Lunch",
            foods: ["Turkey sandwich", "Mixed salad", "Apple"],
          },
          {
            name: "Snack",
            foods: ["Greek yogurt", "Granola"],
          },
          {
            name: "Dinner",
            foods: ["Grilled fish", "Quinoa", "Steamed vegetables"],
          },
        ],
      },
    ],
  },
];

export default function Goals() {
  const { toast } = useToast();
  const prefs = getUserPreferences();
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(
    prefs.currentGoal || null
  );

  const handleSelectGoal = (goal: Goal) => {
    setSelectedGoal(goal);
    saveCurrentGoal(goal);
    toast({
      title: "Goal Set",
      description: `Your macro targets have been updated for ${goal.name}`,
    });
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "weight-loss":
        return TrendingDown;
      case "muscle-gain":
        return TrendingUp;
      case "maintenance":
        return Activity;
      default:
        return Activity;
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case "weight-loss":
        return "text-chart-4";
      case "muscle-gain":
        return "text-chart-2";
      case "maintenance":
        return "text-chart-3";
      default:
        return "text-primary";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-8">
          <h1 className="font-heading font-bold text-3xl sm:text-4xl mb-2" data-testid="text-page-title">
            Goals & Meal Plans
          </h1>
          <p className="text-muted-foreground">
            Choose a goal and get personalized macro targets with sample meal plans
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {goalTemplates.map((goal) => {
            const Icon = getIcon(goal.type);
            const isSelected = selectedGoal?.id === goal.id;

            return (
              <Card
                key={goal.id}
                className={`hover-elevate transition-all cursor-pointer ${
                  isSelected ? "ring-2 ring-primary" : ""
                }`}
                onClick={() => handleSelectGoal(goal)}
                data-testid={`card-goal-${goal.id}`}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className={`w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center ${getColor(goal.type)}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    {isSelected && (
                      <Badge variant="default" className="gap-1">
                        <Check className="w-3 h-3" />
                        Active
                      </Badge>
                    )}
                  </div>
                  <CardTitle>{goal.name}</CardTitle>
                  <CardDescription>{goal.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="pt-4 border-t">
                      <h4 className="font-semibold text-sm mb-3">Daily Targets</h4>
                      <div className="grid grid-cols-2 gap-2 text-xs tabular-nums">
                        <div className="text-muted-foreground">
                          Calories: <span className="text-foreground font-medium">{goal.macroTargets.calories}</span>
                        </div>
                        <div className="text-muted-foreground">
                          Protein: <span className="text-foreground font-medium">{goal.macroTargets.protein}g</span>
                        </div>
                        <div className="text-muted-foreground">
                          Carbs: <span className="text-foreground font-medium">{goal.macroTargets.carbs}g</span>
                        </div>
                        <div className="text-muted-foreground">
                          Fats: <span className="text-foreground font-medium">{goal.macroTargets.fats}g</span>
                        </div>
                        <div className="text-muted-foreground col-span-2">
                          Fiber: <span className="text-foreground font-medium">{goal.macroTargets.fiber}g</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {selectedGoal && selectedGoal.mealPlan && (
          <Card>
            <CardHeader>
              <CardTitle>Sample Meal Plan - {selectedGoal.name}</CardTitle>
              <CardDescription>
                A suggested daily meal structure to help you reach your goals
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {selectedGoal.mealPlan.map((planDay, dayIndex) => (
                  <div key={dayIndex}>
                    <h3 className="font-semibold text-lg mb-4">{planDay.day}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {planDay.meals.map((meal, mealIndex) => (
                        <Card key={mealIndex} className="bg-accent/30" data-testid={`card-meal-${mealIndex}`}>
                          <CardContent className="p-4">
                            <h4 className="font-semibold mb-3">{meal.name}</h4>
                            <ul className="space-y-1.5">
                              {meal.foods.map((food, foodIndex) => (
                                <li
                                  key={foodIndex}
                                  className="text-sm text-muted-foreground flex items-start gap-2"
                                >
                                  <span className="text-primary mt-1">•</span>
                                  <span>{food}</span>
                                </li>
                              ))}
                            </ul>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 bg-accent/20 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong>Note:</strong> This is a sample meal plan for guidance. Use the Macro Calculator to search specific foods and customize your meals to match these targets.
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
