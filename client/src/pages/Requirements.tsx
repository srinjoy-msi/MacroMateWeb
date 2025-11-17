import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Label } from "@/components/ui/label";
import { Flame, Beef, Wheat, Droplet, Leaf, Target } from "lucide-react";
import { MacroRequirements, MealEntry } from "@shared/schema";
import { getUserPreferences, saveMacroRequirements } from "@/lib/localStorage";
import { useToast } from "@/hooks/use-toast";

export default function Requirements() {
  const { toast } = useToast();
  const [requirements, setRequirements] = useState<MacroRequirements>({
    calories: 2000,
    protein: 150,
    carbs: 200,
    fats: 65,
    fiber: 25,
  });

  const { data: todaysMeals = [] } = useQuery<MealEntry[]>({
    queryKey: ["/api/meals/today"],
  });

  useEffect(() => {
    const prefs = getUserPreferences();
    if (prefs.macroRequirements) {
      setRequirements(prefs.macroRequirements);
    }
  }, []);

  const handleSave = () => {
    saveMacroRequirements(requirements);
    toast({
      title: "Requirements Saved",
      description: "Your daily macro targets have been updated",
    });
  };

  const totals = todaysMeals.reduce(
    (acc, meal) => ({
      calories: acc.calories + meal.calories,
      protein: acc.protein + meal.protein,
      carbs: acc.carbs + meal.carbs,
      fats: acc.fats + meal.fats,
      fiber: acc.fiber + meal.fiber,
    }),
    { calories: 0, protein: 0, carbs: 0, fats: 0, fiber: 0 }
  );

  const macros = [
    {
      label: "Calories",
      icon: Flame,
      current: totals.calories,
      target: requirements.calories,
      unit: "",
      color: "bg-chart-1",
    },
    {
      label: "Protein",
      icon: Beef,
      current: Math.round(totals.protein * 10) / 10,
      target: requirements.protein,
      unit: "g",
      color: "bg-chart-2",
    },
    {
      label: "Carbs",
      icon: Wheat,
      current: Math.round(totals.carbs * 10) / 10,
      target: requirements.carbs,
      unit: "g",
      color: "bg-chart-3",
    },
    {
      label: "Fats",
      icon: Droplet,
      current: Math.round(totals.fats * 10) / 10,
      target: requirements.fats,
      unit: "g",
      color: "bg-chart-4",
    },
    {
      label: "Fiber",
      icon: Leaf,
      current: Math.round(totals.fiber * 10) / 10,
      target: requirements.fiber,
      unit: "g",
      color: "bg-chart-5",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-8">
          <h1 className="font-heading font-bold text-3xl sm:text-4xl mb-2" data-testid="text-page-title">
            Daily Requirements
          </h1>
          <p className="text-muted-foreground">
            Set your daily macro targets and track your progress
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                Set Your Goals
              </CardTitle>
              <CardDescription>
                Enter your daily macro requirements
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="calories">Daily Calories</Label>
                  <Input
                    id="calories"
                    type="number"
                    value={requirements.calories}
                    onChange={(e) =>
                      setRequirements((prev) => ({
                        ...prev,
                        calories: Number(e.target.value),
                      }))
                    }
                    className="h-12 tabular-nums"
                    data-testid="input-calories-target"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="protein">Protein (g)</Label>
                  <Input
                    id="protein"
                    type="number"
                    value={requirements.protein}
                    onChange={(e) =>
                      setRequirements((prev) => ({
                        ...prev,
                        protein: Number(e.target.value),
                      }))
                    }
                    className="h-12 tabular-nums"
                    data-testid="input-protein-target"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="carbs">Carbohydrates (g)</Label>
                  <Input
                    id="carbs"
                    type="number"
                    value={requirements.carbs}
                    onChange={(e) =>
                      setRequirements((prev) => ({
                        ...prev,
                        carbs: Number(e.target.value),
                      }))
                    }
                    className="h-12 tabular-nums"
                    data-testid="input-carbs-target"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fats">Fats (g)</Label>
                  <Input
                    id="fats"
                    type="number"
                    value={requirements.fats}
                    onChange={(e) =>
                      setRequirements((prev) => ({
                        ...prev,
                        fats: Number(e.target.value),
                      }))
                    }
                    className="h-12 tabular-nums"
                    data-testid="input-fats-target"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fiber">Fiber (g)</Label>
                  <Input
                    id="fiber"
                    type="number"
                    value={requirements.fiber}
                    onChange={(e) =>
                      setRequirements((prev) => ({
                        ...prev,
                        fiber: Number(e.target.value),
                      }))
                    }
                    className="h-12 tabular-nums"
                    data-testid="input-fiber-target"
                  />
                </div>
              </div>

              <Button onClick={handleSave} className="w-full" data-testid="button-save-requirements">
                Save Requirements
              </Button>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Today's Progress</CardTitle>
                <CardDescription>
                  Track how you're doing against your daily goals
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {macros.map((macro) => {
                  const Icon = macro.icon;
                  const percentage = Math.min(
                    100,
                    (macro.current / macro.target) * 100
                  );
                  const remaining = Math.max(0, macro.target - macro.current);

                  return (
                    <div key={macro.label} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4 text-muted-foreground" />
                          <span className="font-medium">{macro.label}</span>
                        </div>
                        <div className="text-sm tabular-nums" data-testid={`text-progress-${macro.label.toLowerCase()}`}>
                          <span className="font-semibold">{macro.current}</span>
                          <span className="text-muted-foreground">
                            {" "}/ {macro.target}
                            {macro.unit}
                          </span>
                        </div>
                      </div>
                      <Progress value={percentage} className="h-3" data-testid={`progress-${macro.label.toLowerCase()}`} />
                      <div className="text-xs text-muted-foreground">
                        {remaining > 0
                          ? `${Math.round(remaining * 10) / 10}${macro.unit} remaining`
                          : "Goal reached!"}
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {todaysMeals.length === 0 && (
              <Card className="bg-accent/30 border-accent-border">
                <CardContent className="p-6 text-center">
                  <p className="text-sm text-muted-foreground">
                    No meals logged today. Start by using the{" "}
                    <a href="/calculator" className="text-primary hover:underline">
                      Macro Calculator
                    </a>{" "}
                    to add foods.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
