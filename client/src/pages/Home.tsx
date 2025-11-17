import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calculator, Target, Lightbulb, BarChart3, Utensils, TrendingUp } from "lucide-react";
import heroImage from "@assets/generated_images/Hero_healthy_food_flat_lay_5950d659.png";

const features = [
  {
    icon: Calculator,
    title: "Macro Calculator",
    description: "Search any food and get instant macro breakdowns with custom serving sizes",
  },
  {
    icon: Target,
    title: "Daily Goals",
    description: "Set your daily macro requirements and track progress with visual indicators",
  },
  {
    icon: Lightbulb,
    title: "Smart Suggestions",
    description: "Get personalized food recommendations based on your remaining macros",
  },
  {
    icon: Utensils,
    title: "Meal Planning",
    description: "Pre-built meal plans for weight loss, muscle gain, or maintenance goals",
  },
  {
    icon: BarChart3,
    title: "Visual Dashboard",
    description: "Track your nutrition with interactive charts and detailed breakdowns",
  },
  {
    icon: TrendingUp,
    title: "Progress Tracking",
    description: "Monitor your macro intake over time and adjust as needed",
  },
];

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen">
      <div className="relative h-[60vh] min-h-[500px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70 z-10" />
        <img
          src={heroImage}
          alt="Fresh healthy food ingredients"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 h-full flex items-center justify-center px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-6" data-testid="text-hero-title">
              Track Your Macros.<br />Achieve Your Goals.
            </h1>
            <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              MacroMate makes nutrition tracking simple with instant food search, personalized suggestions, and smart meal planning.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-primary/90 backdrop-blur-md border border-primary-border text-lg px-8"
                onClick={() => setLocation("/calculator")}
                data-testid="link-cta-calculator"
              >
                Start Tracking
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-background/20 backdrop-blur-md text-white border-white/30 text-lg px-8"
                onClick={() => setLocation("/goals")}
                data-testid="link-cta-goals"
              >
                Explore Goals
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center mb-16">
          <h2 className="font-heading font-semibold text-3xl sm:text-4xl mb-4" data-testid="text-features-title">
            Everything You Need to Succeed
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Powerful features designed to make macro tracking effortless and effective
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="hover-elevate transition-all duration-200" data-testid={`card-feature-${index}`}>
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <Card className="bg-accent/30 border-accent-border">
            <CardContent className="p-8 sm:p-12">
              <h3 className="font-heading font-semibold text-2xl sm:text-3xl mb-4" data-testid="text-cta-title">
                Ready to Transform Your Nutrition?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Join thousands of users who are achieving their health goals with MacroMate's intelligent tracking system.
              </p>
              <Button 
                size="lg" 
                className="text-lg px-8"
                onClick={() => setLocation("/requirements")}
                data-testid="link-cta-requirements"
              >
                Set Your Goals
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
