import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Search, Plus, Flame, Beef, Wheat, Droplet, Leaf } from "lucide-react";
import { FoodItem, MealEntry } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";

export default function Calculator() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [quantity, setQuantity] = useState(100);
  const { toast } = useToast();

  const { data: searchResults, isLoading } = useQuery<FoodItem[]>({
    queryKey: ["/api/foods/search", searchQuery],
    enabled: searchQuery.length > 2,
  });

  const addMeal = useMutation({
    mutationFn: async (meal: Omit<MealEntry, "id" | "date">) => {
      const response = await apiRequest("POST", "/api/meals", meal);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Meal Added",
        description: "Food item has been added to today's meals",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/meals/today"] });
      setSelectedFood(null);
      setQuantity(100);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to add meal",
        variant: "destructive",
      });
    },
  });

  const handleAddMeal = () => {
    if (!selectedFood) return;

    const multiplier = quantity / selectedFood.servingSize;
    addMeal.mutate({
      foodId: selectedFood.id,
      foodName: selectedFood.name,
      quantity,
      servingUnit: selectedFood.servingUnit,
      calories: Math.round(selectedFood.calories * multiplier),
      protein: Math.round(selectedFood.protein * multiplier * 10) / 10,
      carbs: Math.round(selectedFood.carbs * multiplier * 10) / 10,
      fats: Math.round(selectedFood.fats * multiplier * 10) / 10,
      fiber: Math.round(selectedFood.fiber * multiplier * 10) / 10,
    });
  };

  const calculateMacros = (food: FoodItem, qty: number) => {
    const multiplier = qty / food.servingSize;
    return {
      calories: Math.round(food.calories * multiplier),
      protein: Math.round(food.protein * multiplier * 10) / 10,
      carbs: Math.round(food.carbs * multiplier * 10) / 10,
      fats: Math.round(food.fats * multiplier * 10) / 10,
      fiber: Math.round(food.fiber * multiplier * 10) / 10,
    };
  };

  const macros = selectedFood ? calculateMacros(selectedFood, quantity) : null;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-8">
          <h1 className="font-heading font-bold text-3xl sm:text-4xl mb-2" data-testid="text-page-title">
            Macro Calculator
          </h1>
          <p className="text-muted-foreground">
            Search for any food item to see its nutritional breakdown
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Search Food</CardTitle>
                <CardDescription>Enter a food name to get started</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    placeholder="e.g., banana, chicken breast, oats..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 h-12"
                    data-testid="input-food-search"
                  />
                </div>

                {isLoading && (
                  <div className="text-sm text-muted-foreground text-center py-4">
                    Searching...
                  </div>
                )}

                {searchResults && searchResults.length > 0 && (
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {searchResults.map((food) => (
                      <Card
                        key={food.id}
                        className={`cursor-pointer hover-elevate transition-all ${
                          selectedFood?.id === food.id ? "ring-2 ring-primary" : ""
                        }`}
                        onClick={() => setSelectedFood(food)}
                        data-testid={`card-food-${food.id}`}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="font-semibold">{food.name}</h3>
                              <p className="text-sm text-muted-foreground">
                                {food.servingSize}{food.servingUnit}
                              </p>
                            </div>
                            <Badge variant="secondary">{food.category}</Badge>
                          </div>
                          <div className="flex gap-4 mt-3 text-xs tabular-nums">
                            <span className="text-muted-foreground">
                              {food.calories} cal
                            </span>
                            <span className="text-muted-foreground">
                              P: {food.protein}g
                            </span>
                            <span className="text-muted-foreground">
                              C: {food.carbs}g
                            </span>
                            <span className="text-muted-foreground">
                              F: {food.fats}g
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}

                {searchResults && searchResults.length === 0 && searchQuery.length > 2 && (
                  <div className="text-sm text-muted-foreground text-center py-8">
                    No foods found. Try a different search term.
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div>
            {selectedFood ? (
              <Card>
                <CardHeader>
                  <CardTitle>{selectedFood.name}</CardTitle>
                  <CardDescription>Adjust quantity to see macro changes</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">
                        Quantity ({selectedFood.servingUnit})
                      </label>
                      <Input
                        type="number"
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                        className="w-24 h-9 text-right tabular-nums"
                        min={1}
                        data-testid="input-quantity"
                      />
                    </div>
                    <Slider
                      value={[quantity]}
                      onValueChange={(values) => setQuantity(values[0])}
                      min={10}
                      max={500}
                      step={10}
                      className="w-full"
                      data-testid="slider-quantity"
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Flame className="w-4 h-4" />
                          <span>Calories</span>
                        </div>
                        <div className="text-3xl font-bold tabular-nums" data-testid="text-calories">
                          {macros?.calories}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Beef className="w-4 h-4" />
                          <span>Protein</span>
                        </div>
                        <div className="text-3xl font-bold tabular-nums" data-testid="text-protein">
                          {macros?.protein}g
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Wheat className="w-4 h-4" />
                          <span>Carbs</span>
                        </div>
                        <div className="text-3xl font-bold tabular-nums" data-testid="text-carbs">
                          {macros?.carbs}g
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Droplet className="w-4 h-4" />
                          <span>Fats</span>
                        </div>
                        <div className="text-3xl font-bold tabular-nums" data-testid="text-fats">
                          {macros?.fats}g
                        </div>
                      </div>
                      <div className="space-y-2 col-span-2">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Leaf className="w-4 h-4" />
                          <span>Fiber</span>
                        </div>
                        <div className="text-2xl font-bold tabular-nums" data-testid="text-fiber">
                          {macros?.fiber}g
                        </div>
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={handleAddMeal}
                    className="w-full gap-2"
                    disabled={addMeal.isPending}
                    data-testid="button-add-meal"
                  >
                    <Plus className="w-4 h-4" />
                    {addMeal.isPending ? "Adding..." : "Add to Today's Meals"}
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card className="h-full flex items-center justify-center">
                <CardContent className="text-center py-12">
                  <Search className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">No Food Selected</h3>
                  <p className="text-muted-foreground text-sm">
                    Search and select a food item to see its nutritional information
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
