import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Beef, Wheat, Droplet, Leaf, Plus, Lightbulb } from "lucide-react";
import { FoodItem, MealEntry } from "@shared/schema";
import { getUserPreferences } from "@/lib/localStorage";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";

export default function Suggestions() {
  const { toast } = useToast();

  const { data: todaysMeals = [] } = useQuery<MealEntry[]>({
    queryKey: ["/api/meals/today"],
  });

  const { data: allFoods = [] } = useQuery<FoodItem[]>({
    queryKey: ["/api/foods"],
  });

  const addMeal = useMutation({
    mutationFn: async (food: FoodItem) => {
      const meal = {
        foodId: food.id,
        foodName: food.name,
        quantity: food.servingSize,
        servingUnit: food.servingUnit,
        calories: food.calories,
        protein: food.protein,
        carbs: food.carbs,
        fats: food.fats,
        fiber: food.fiber,
      };
      const response = await apiRequest("POST", "/api/meals", meal);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Meal Added",
        description: "Food item has been added to today's meals",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/meals/today"] });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to add meal",
        variant: "destructive",
      });
    },
  });

  const prefs = getUserPreferences();
  const requirements = prefs.macroRequirements || {
    calories: 2000,
    protein: 150,
    carbs: 200,
    fats: 65,
    fiber: 25,
  };

  const totals = todaysMeals.reduce(
    (acc, meal) => ({
      protein: acc.protein + meal.protein,
      carbs: acc.carbs + meal.carbs,
      fats: acc.fats + meal.fats,
      fiber: acc.fiber + meal.fiber,
    }),
    { protein: 0, carbs: 0, fats: 0, fiber: 0 }
  );

  const remaining = {
    protein: Math.max(0, requirements.protein - totals.protein),
    carbs: Math.max(0, requirements.carbs - totals.carbs),
    fats: Math.max(0, requirements.fats - totals.fats),
    fiber: Math.max(0, requirements.fiber - totals.fiber),
  };

  const highProteinFoods = allFoods
    .filter((f) => f.protein / f.calories > 0.15)
    .sort((a, b) => b.protein - a.protein)
    .slice(0, 8);

  const lowCarbFoods = allFoods
    .filter((f) => f.carbs / f.calories < 0.15)
    .sort((a, b) => a.carbs - b.carbs)
    .slice(0, 8);

  const highFiberFoods = allFoods
    .filter((f) => f.fiber > 3)
    .sort((a, b) => b.fiber - a.fiber)
    .slice(0, 8);

  const balancedFoods = allFoods
    .filter((f) => {
      const proteinRatio = f.protein / f.calories;
      const carbRatio = f.carbs / f.calories;
      const fatRatio = f.fats / f.calories;
      return (
        proteinRatio > 0.08 &&
        proteinRatio < 0.25 &&
        carbRatio > 0.1 &&
        carbRatio < 0.4 &&
        fatRatio > 0.05 &&
        fatRatio < 0.35
      );
    })
    .slice(0, 8);

  const FoodCard = ({ food }: { food: FoodItem }) => (
    <Card className="hover-elevate transition-all" data-testid={`card-suggestion-${food.id}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex-1">
            <h3 className="font-semibold mb-1">{food.name}</h3>
            <p className="text-xs text-muted-foreground">
              {food.servingSize}{food.servingUnit}
            </p>
          </div>
          <Button
            size="icon"
            variant="ghost"
            onClick={() => addMeal.mutate(food)}
            disabled={addMeal.isPending}
            data-testid={`button-add-${food.id}`}
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs tabular-nums">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-chart-1" />
            <span className="text-muted-foreground">{food.calories} cal</span>
          </div>
          <div className="flex items-center gap-1">
            <Beef className="w-3 h-3 text-muted-foreground" />
            <span className="text-muted-foreground">P: {food.protein}g</span>
          </div>
          <div className="flex items-center gap-1">
            <Wheat className="w-3 h-3 text-muted-foreground" />
            <span className="text-muted-foreground">C: {food.carbs}g</span>
          </div>
          <div className="flex items-center gap-1">
            <Droplet className="w-3 h-3 text-muted-foreground" />
            <span className="text-muted-foreground">F: {food.fats}g</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-8">
          <h1 className="font-heading font-bold text-3xl sm:text-4xl mb-2" data-testid="text-page-title">
            Smart Suggestions
          </h1>
          <p className="text-muted-foreground">
            Personalized food recommendations based on your macro goals
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-1">
                <Beef className="w-4 h-4 text-chart-2" />
                <span className="text-sm text-muted-foreground">Protein Left</span>
              </div>
              <div className="text-2xl font-bold tabular-nums" data-testid="text-remaining-protein">
                {Math.round(remaining.protein * 10) / 10}g
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-1">
                <Wheat className="w-4 h-4 text-chart-3" />
                <span className="text-sm text-muted-foreground">Carbs Left</span>
              </div>
              <div className="text-2xl font-bold tabular-nums" data-testid="text-remaining-carbs">
                {Math.round(remaining.carbs * 10) / 10}g
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-1">
                <Droplet className="w-4 h-4 text-chart-4" />
                <span className="text-sm text-muted-foreground">Fats Left</span>
              </div>
              <div className="text-2xl font-bold tabular-nums" data-testid="text-remaining-fats">
                {Math.round(remaining.fats * 10) / 10}g
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-1">
                <Leaf className="w-4 h-4 text-chart-5" />
                <span className="text-sm text-muted-foreground">Fiber Left</span>
              </div>
              <div className="text-2xl font-bold tabular-nums" data-testid="text-remaining-fiber">
                {Math.round(remaining.fiber * 10) / 10}g
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="high-protein" className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
            <TabsTrigger value="high-protein" data-testid="tab-high-protein">High Protein</TabsTrigger>
            <TabsTrigger value="low-carb" data-testid="tab-low-carb">Low Carb</TabsTrigger>
            <TabsTrigger value="high-fiber" data-testid="tab-high-fiber">High Fiber</TabsTrigger>
            <TabsTrigger value="balanced" data-testid="tab-balanced">Balanced</TabsTrigger>
          </TabsList>

          <TabsContent value="high-protein" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-primary" />
                  High Protein Foods
                </CardTitle>
                <CardDescription>
                  Perfect for hitting your protein goals
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {highProteinFoods.map((food) => (
                    <FoodCard key={food.id} food={food} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="low-carb" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-primary" />
                  Low Carb Foods
                </CardTitle>
                <CardDescription>
                  Great options when you want to minimize carbs
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {lowCarbFoods.map((food) => (
                    <FoodCard key={food.id} food={food} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="high-fiber" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-primary" />
                  High Fiber Foods
                </CardTitle>
                <CardDescription>
                  Boost your fiber intake with these options
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {highFiberFoods.map((food) => (
                    <FoodCard key={food.id} food={food} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="balanced" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-primary" />
                  Balanced Meals
                </CardTitle>
                <CardDescription>
                  Well-rounded options with good macro distribution
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {balancedFoods.map((food) => (
                    <FoodCard key={food.id} food={food} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
