import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Flame, Beef, Wheat, Droplet, Leaf, TrendingUp, Trash2 } from "lucide-react";
import { MealEntry } from "@shared/schema";
import { getUserPreferences } from "@/lib/localStorage";
import { ResponsiveContainer, PieChart, Pie, Cell, Legend, Tooltip } from "recharts";
import { useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const COLORS = {
  protein: "hsl(var(--chart-2))",
  carbs: "hsl(var(--chart-3))",
  fats: "hsl(var(--chart-4))",
};

export default function Dashboard() {
  const { toast } = useToast();
  const prefs = getUserPreferences();

  const { data: todaysMeals = [] } = useQuery<MealEntry[]>({
    queryKey: ["/api/meals/today"],
  });

  const deleteMeal = useMutation({
    mutationFn: async (mealId: string) => {
      const response = await apiRequest("DELETE", `/api/meals/${mealId}`);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Meal Removed",
        description: "Food item has been removed from today's meals",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/meals/today"] });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to remove meal",
        variant: "destructive",
      });
    },
  });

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

  const requirements = prefs.macroRequirements || {
    calories: 2000,
    protein: 150,
    carbs: 200,
    fats: 65,
    fiber: 25,
  };

  const macroDistribution = [
    {
      name: "Protein",
      value: Math.round(totals.protein * 4),
      grams: totals.protein,
      color: COLORS.protein,
    },
    {
      name: "Carbs",
      value: Math.round(totals.carbs * 4),
      grams: totals.carbs,
      color: COLORS.carbs,
    },
    {
      name: "Fats",
      value: Math.round(totals.fats * 9),
      grams: totals.fats,
      color: COLORS.fats,
    },
  ];

  const stats = [
    {
      label: "Calories",
      icon: Flame,
      value: totals.calories,
      target: requirements.calories,
      unit: "",
      color: "text-chart-1",
    },
    {
      label: "Protein",
      icon: Beef,
      value: Math.round(totals.protein * 10) / 10,
      target: requirements.protein,
      unit: "g",
      color: "text-chart-2",
    },
    {
      label: "Carbs",
      icon: Wheat,
      value: Math.round(totals.carbs * 10) / 10,
      target: requirements.carbs,
      unit: "g",
      color: "text-chart-3",
    },
    {
      label: "Fats",
      icon: Droplet,
      value: Math.round(totals.fats * 10) / 10,
      target: requirements.fats,
      unit: "g",
      color: "text-chart-4",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-8">
          <h1 className="font-heading font-bold text-3xl sm:text-4xl mb-2" data-testid="text-page-title">
            Dashboard
          </h1>
          <p className="text-muted-foreground">
            Overview of your daily nutrition and progress
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Today's Summary</CardTitle>
                <CardDescription>
                  {new Date().toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {stats.map((stat) => {
                    const Icon = stat.icon;
                    const percentage = Math.min(
                      100,
                      Math.round((stat.value / stat.target) * 100)
                    );

                    return (
                      <div key={stat.label} className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Icon className={`w-4 h-4 ${stat.color}`} />
                          <span className="text-sm text-muted-foreground">
                            {stat.label}
                          </span>
                        </div>
                        <div className="text-2xl font-bold tabular-nums" data-testid={`stat-${stat.label.toLowerCase()}`}>
                          {stat.value}
                          {stat.unit}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          of {stat.target}
                          {stat.unit} ({percentage}%)
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Today's Meals</CardTitle>
                <CardDescription>
                  {todaysMeals.length} {todaysMeals.length === 1 ? "item" : "items"} logged
                </CardDescription>
              </CardHeader>
              <CardContent>
                {todaysMeals.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground mb-4">
                      No meals logged yet today
                    </p>
                    <a href="/calculator">
                      <Button>Add Your First Meal</Button>
                    </a>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {todaysMeals.map((meal) => (
                      <Card key={meal.id} className="bg-accent/30" data-testid={`card-meal-${meal.id}`}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <h3 className="font-semibold mb-1">{meal.foodName}</h3>
                              <p className="text-xs text-muted-foreground mb-2">
                                {meal.quantity}
                                {meal.servingUnit}
                              </p>
                              <div className="flex flex-wrap gap-3 text-xs tabular-nums">
                                <span className="text-muted-foreground">
                                  {meal.calories} cal
                                </span>
                                <span className="text-muted-foreground">
                                  P: {meal.protein}g
                                </span>
                                <span className="text-muted-foreground">
                                  C: {meal.carbs}g
                                </span>
                                <span className="text-muted-foreground">
                                  F: {meal.fats}g
                                </span>
                                <span className="text-muted-foreground">
                                  Fiber: {meal.fiber}g
                                </span>
                              </div>
                            </div>
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => deleteMeal.mutate(meal.id)}
                              disabled={deleteMeal.isPending}
                              data-testid={`button-delete-${meal.id}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Macro Distribution</CardTitle>
                <CardDescription>Calorie breakdown by macronutrient</CardDescription>
              </CardHeader>
              <CardContent>
                {totals.calories > 0 ? (
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={macroDistribution}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) =>
                            `${name} ${(percent * 100).toFixed(0)}%`
                          }
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {macroDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                              const data = payload[0].payload;
                              return (
                                <div className="bg-popover border border-popover-border rounded-lg p-3 shadow-lg">
                                  <p className="font-semibold">{data.name}</p>
                                  <p className="text-sm text-muted-foreground">
                                    {Math.round(data.grams * 10) / 10}g ({data.value} cal)
                                  </p>
                                </div>
                              );
                            }
                            return null;
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="h-72 flex items-center justify-center text-center">
                    <div>
                      <p className="text-muted-foreground mb-2">
                        No data to display
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Add meals to see your macro distribution
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {prefs.currentGoal && (
              <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    Current Goal
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div>
                      <h3 className="font-semibold text-lg">{prefs.currentGoal.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {prefs.currentGoal.description}
                      </p>
                    </div>
                    <a href="/goals">
                      <Button variant="outline" size="sm" className="mt-2">
                        View Meal Plan
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
