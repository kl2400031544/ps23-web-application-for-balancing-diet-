import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { Apple, Beef, Droplet, Activity, AlertCircle, CheckCircle2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

interface NutrientData {
  name: string;
  current: number;
  recommended: number;
  unit: string;
  status: "deficit" | "optimal" | "excess";
}

interface DietaryEntry {
  meal: string;
  food: string;
  portion: string;
  time: string;
}

export function UserDashboard() {
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [activityLevel, setActivityLevel] = useState("");
  const [analyzed, setAnalyzed] = useState(false);
  const [todaysMeals, setTodaysMeals] = useState<DietaryEntry[]>([
    { meal: "Breakfast", food: "Oatmeal with berries", portion: "1 cup", time: "08:00 AM" },
    { meal: "Lunch", food: "Grilled chicken salad", portion: "Medium bowl", time: "01:00 PM" },
  ]);

  const [newMeal, setNewMeal] = useState({
    meal: "",
    food: "",
    portion: "",
  });

  const nutrients: NutrientData[] = [
    { name: "Protein", current: 45, recommended: 65, unit: "g", status: "deficit" },
    { name: "Iron", current: 8, recommended: 15, unit: "mg", status: "deficit" },
    { name: "Calcium", current: 950, recommended: 1000, unit: "mg", status: "optimal" },
    { name: "Vitamin D", current: 12, recommended: 20, unit: "μg", status: "deficit" },
    { name: "Vitamin C", current: 85, recommended: 75, unit: "mg", status: "optimal" },
    { name: "Fiber", current: 18, recommended: 25, unit: "g", status: "deficit" },
  ];

  const handleAnalyze = () => {
    if (age && gender && weight && height && activityLevel) {
      setAnalyzed(true);
    }
  };

  const handleAddMeal = () => {
    if (newMeal.meal && newMeal.food && newMeal.portion) {
      const now = new Date();
      const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
      setTodaysMeals([...todaysMeals, { ...newMeal, time }]);
      setNewMeal({ meal: "", food: "", portion: "" });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "deficit":
        return "bg-red-500";
      case "optimal":
        return "bg-green-500";
      case "excess":
        return "bg-yellow-500";
      default:
        return "bg-gray-500";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "deficit":
        return <Badge variant="destructive" className="gap-1"><AlertCircle className="w-3 h-3" /> Deficit</Badge>;
      case "optimal":
        return <Badge className="bg-green-600 hover:bg-green-700 gap-1"><CheckCircle2 className="w-3 h-3" /> Optimal</Badge>;
      case "excess":
        return <Badge className="bg-yellow-600 hover:bg-yellow-700 gap-1"><AlertCircle className="w-3 h-3" /> Excess</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="profile">My Profile</TabsTrigger>
          <TabsTrigger value="tracking">Daily Tracking</TabsTrigger>
          <TabsTrigger value="analysis">Nutrient Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>
                Enter your details to receive personalized dietary recommendations
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="Enter age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select value={gender} onValueChange={setGender}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    placeholder="Enter weight"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="height">Height (cm)</Label>
                  <Input
                    id="height"
                    type="number"
                    placeholder="Enter height"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="activity">Activity Level</Label>
                  <Select value={activityLevel} onValueChange={setActivityLevel}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select activity level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sedentary">Sedentary (little or no exercise)</SelectItem>
                      <SelectItem value="light">Light (exercise 1-3 days/week)</SelectItem>
                      <SelectItem value="moderate">Moderate (exercise 3-5 days/week)</SelectItem>
                      <SelectItem value="active">Active (exercise 6-7 days/week)</SelectItem>
                      <SelectItem value="very-active">Very Active (intense exercise daily)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button onClick={handleAnalyze} className="w-full">
                Analyze Nutritional Needs
              </Button>
            </CardContent>
          </Card>

          {analyzed && (
            <Card>
              <CardHeader>
                <CardTitle>Personalized Diet Plan</CardTitle>
                <CardDescription>
                  Based on your profile, here are your daily nutritional targets
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-4 border rounded-lg">
                    <Activity className="w-8 h-8 text-blue-500" />
                    <div>
                      <p className="text-sm text-muted-foreground">Daily Calories</p>
                      <p className="text-2xl">2,200 kcal</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 border rounded-lg">
                    <Beef className="w-8 h-8 text-red-500" />
                    <div>
                      <p className="text-sm text-muted-foreground">Protein</p>
                      <p className="text-2xl">65g</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 border rounded-lg">
                    <Apple className="w-8 h-8 text-green-500" />
                    <div>
                      <p className="text-sm text-muted-foreground">Carbohydrates</p>
                      <p className="text-2xl">275g</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 border rounded-lg">
                    <Droplet className="w-8 h-8 text-yellow-500" />
                    <div>
                      <p className="text-sm text-muted-foreground">Healthy Fats</p>
                      <p className="text-2xl">73g</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="tracking" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Today's Meals</CardTitle>
              <CardDescription>Track your daily food intake</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                {todaysMeals.map((entry, index) => (
                  <div key={index} className="p-4 border rounded-lg flex justify-between items-center">
                    <div>
                      <p className="font-medium">{entry.meal}</p>
                      <p className="text-sm text-muted-foreground">{entry.food} - {entry.portion}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">{entry.time}</p>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 space-y-4">
                <h4 className="font-medium">Add New Meal</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <Select value={newMeal.meal} onValueChange={(value) => setNewMeal({ ...newMeal, meal: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Meal type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Breakfast">Breakfast</SelectItem>
                      <SelectItem value="Lunch">Lunch</SelectItem>
                      <SelectItem value="Dinner">Dinner</SelectItem>
                      <SelectItem value="Snack">Snack</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input
                    placeholder="Food name"
                    value={newMeal.food}
                    onChange={(e) => setNewMeal({ ...newMeal, food: e.target.value })}
                  />
                  <Input
                    placeholder="Portion size"
                    value={newMeal.portion}
                    onChange={(e) => setNewMeal({ ...newMeal, portion: e.target.value })}
                  />
                </div>
                <Button onClick={handleAddMeal} className="w-full">Add Meal</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analysis" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Nutrient Intake Analysis</CardTitle>
              <CardDescription>
                Current vs. recommended daily intake based on your dietary habits
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {nutrients.map((nutrient, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{nutrient.name}</span>
                      {getStatusBadge(nutrient.status)}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {nutrient.current} / {nutrient.recommended} {nutrient.unit}
                    </span>
                  </div>
                  <div className="relative">
                    <Progress
                      value={(nutrient.current / nutrient.recommended) * 100}
                      className="h-2"
                    />
                    <div
                      className={`absolute top-0 left-0 h-2 rounded-full ${getStatusColor(
                        nutrient.status
                      )}`}
                      style={{ width: `${Math.min((nutrient.current / nutrient.recommended) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-orange-200 bg-orange-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-orange-600" />
                Dietary Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <h4 className="font-medium text-orange-900">Immediate Actions:</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-orange-800">
                  <li>Increase protein intake: Add lean meats, fish, eggs, or legumes to meals</li>
                  <li>Boost iron levels: Include spinach, red meat, or iron-fortified cereals</li>
                  <li>Improve Vitamin D: Get 15 minutes of sunlight daily or take supplements</li>
                  <li>Add more fiber: Include whole grains, fruits, and vegetables</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium text-orange-900">Sample Meal Plan:</h4>
                <div className="text-sm text-orange-800 space-y-1">
                  <p><strong>Breakfast:</strong> Scrambled eggs with spinach, whole grain toast</p>
                  <p><strong>Lunch:</strong> Grilled salmon with quinoa and steamed broccoli</p>
                  <p><strong>Snack:</strong> Greek yogurt with berries and almonds</p>
                  <p><strong>Dinner:</strong> Lean beef stir-fry with mixed vegetables and brown rice</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
