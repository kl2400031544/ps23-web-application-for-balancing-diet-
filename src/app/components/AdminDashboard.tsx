import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Plus, Edit, Trash2, Users, Database, TrendingUp } from "lucide-react";

interface NutrientDatabase {
  id: number;
  name: string;
  category: string;
  minAge: number;
  maxAge: number;
  recommended: number;
  unit: string;
}

interface UserHealthData {
  id: number;
  name: string;
  age: number;
  status: "deficit" | "normal" | "excess";
  deficits: string[];
  lastChecked: string;
}

export function AdminDashboard() {
  const [nutrients, setNutrients] = useState<NutrientDatabase[]>([
    { id: 1, name: "Protein", category: "Macronutrient", minAge: 9, maxAge: 13, recommended: 65, unit: "g" },
    { id: 2, name: "Iron", category: "Mineral", minAge: 9, maxAge: 13, recommended: 15, unit: "mg" },
    { id: 3, name: "Calcium", category: "Mineral", minAge: 9, maxAge: 18, recommended: 1000, unit: "mg" },
    { id: 4, name: "Vitamin D", category: "Vitamin", minAge: 1, maxAge: 18, recommended: 20, unit: "μg" },
    { id: 5, name: "Vitamin C", category: "Vitamin", minAge: 9, maxAge: 13, recommended: 75, unit: "mg" },
  ]);

  const [users, setUsers] = useState<UserHealthData[]>([
    { id: 1, name: "Sarah Johnson", age: 12, status: "deficit", deficits: ["Iron", "Vitamin D"], lastChecked: "2026-02-23" },
    { id: 2, name: "Michael Chen", age: 15, status: "normal", deficits: [], lastChecked: "2026-02-24" },
    { id: 3, name: "Emma Davis", age: 10, status: "deficit", deficits: ["Protein", "Fiber"], lastChecked: "2026-02-22" },
    { id: 4, name: "Lucas Brown", age: 14, status: "deficit", deficits: ["Calcium"], lastChecked: "2026-02-24" },
  ]);

  const [recommendation, setRecommendation] = useState("");
  const [recommendations, setRecommendations] = useState<string[]>([
    "Children aged 9-13 should consume at least 65g of protein daily",
    "Adolescents need 1000mg of calcium for bone development",
    "Vitamin D deficiency is common - recommend 15 minutes of daily sunlight exposure",
    "Iron-rich foods are crucial for growing children, especially for girls",
  ]);

  const [isAddNutrientOpen, setIsAddNutrientOpen] = useState(false);
  const [newNutrient, setNewNutrient] = useState({
    name: "",
    category: "",
    minAge: "",
    maxAge: "",
    recommended: "",
    unit: "",
  });

  const handleAddNutrient = () => {
    if (newNutrient.name && newNutrient.category && newNutrient.recommended) {
      setNutrients([
        ...nutrients,
        {
          id: nutrients.length + 1,
          name: newNutrient.name,
          category: newNutrient.category,
          minAge: parseInt(newNutrient.minAge) || 0,
          maxAge: parseInt(newNutrient.maxAge) || 100,
          recommended: parseFloat(newNutrient.recommended),
          unit: newNutrient.unit,
        },
      ]);
      setNewNutrient({ name: "", category: "", minAge: "", maxAge: "", recommended: "", unit: "" });
      setIsAddNutrientOpen(false);
    }
  };

  const handleDeleteNutrient = (id: number) => {
    setNutrients(nutrients.filter((n) => n.id !== id));
  };

  const handleAddRecommendation = () => {
    if (recommendation.trim()) {
      setRecommendations([...recommendations, recommendation]);
      setRecommendation("");
    }
  };

  const handleDeleteRecommendation = (index: number) => {
    setRecommendations(recommendations.filter((_, i) => i !== index));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "deficit":
        return "destructive";
      case "normal":
        return "default";
      case "excess":
        return "secondary";
      default:
        return "default";
    }
  };

  const deficitCount = users.filter((u) => u.status === "deficit").length;
  const averageAge = Math.round(users.reduce((sum, u) => sum + u.age, 0) / users.length);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{users.length}</div>
            <p className="text-xs text-muted-foreground">
              Active monitoring
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Users with Deficits</CardTitle>
            <TrendingUp className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{deficitCount}</div>
            <p className="text-xs text-muted-foreground">
              Require intervention
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Nutrient Database</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{nutrients.length}</div>
            <p className="text-xs text-muted-foreground">
              Tracked nutrients
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="nutrients" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="nutrients">Nutritional Data</TabsTrigger>
          <TabsTrigger value="users">User Health Data</TabsTrigger>
          <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
        </TabsList>

        <TabsContent value="nutrients" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Manage Nutritional Database</CardTitle>
                  <CardDescription>
                    Add, edit, and manage nutrient recommendations by age group
                  </CardDescription>
                </div>
                <Dialog open={isAddNutrientOpen} onOpenChange={setIsAddNutrientOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="w-4 h-4 mr-2" />
                      Add Nutrient
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Nutrient</DialogTitle>
                      <DialogDescription>
                        Enter the details for the new nutrient recommendation
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="nutrient-name">Nutrient Name</Label>
                        <Input
                          id="nutrient-name"
                          placeholder="e.g., Vitamin A"
                          value={newNutrient.name}
                          onChange={(e) => setNewNutrient({ ...newNutrient, name: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="category">Category</Label>
                        <Input
                          id="category"
                          placeholder="e.g., Vitamin, Mineral"
                          value={newNutrient.category}
                          onChange={(e) => setNewNutrient({ ...newNutrient, category: e.target.value })}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="min-age">Min Age</Label>
                          <Input
                            id="min-age"
                            type="number"
                            placeholder="0"
                            value={newNutrient.minAge}
                            onChange={(e) => setNewNutrient({ ...newNutrient, minAge: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="max-age">Max Age</Label>
                          <Input
                            id="max-age"
                            type="number"
                            placeholder="18"
                            value={newNutrient.maxAge}
                            onChange={(e) => setNewNutrient({ ...newNutrient, maxAge: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="recommended">Recommended Amount</Label>
                          <Input
                            id="recommended"
                            type="number"
                            placeholder="0"
                            value={newNutrient.recommended}
                            onChange={(e) => setNewNutrient({ ...newNutrient, recommended: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="unit">Unit</Label>
                          <Input
                            id="unit"
                            placeholder="mg, g, μg"
                            value={newNutrient.unit}
                            onChange={(e) => setNewNutrient({ ...newNutrient, unit: e.target.value })}
                          />
                        </div>
                      </div>
                      <Button onClick={handleAddNutrient} className="w-full">
                        Add Nutrient
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nutrient</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Age Range</TableHead>
                    <TableHead>Recommended</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {nutrients.map((nutrient) => (
                    <TableRow key={nutrient.id}>
                      <TableCell className="font-medium">{nutrient.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{nutrient.category}</Badge>
                      </TableCell>
                      <TableCell>
                        {nutrient.minAge}-{nutrient.maxAge} years
                      </TableCell>
                      <TableCell>
                        {nutrient.recommended} {nutrient.unit}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteNutrient(nutrient.id)}
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>User Health Monitoring</CardTitle>
              <CardDescription>
                Track and monitor user health data and nutrient deficits
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Age</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Nutrient Deficits</TableHead>
                    <TableHead>Last Checked</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.name}</TableCell>
                      <TableCell>{user.age} years</TableCell>
                      <TableCell>
                        <Badge variant={getStatusColor(user.status)}>
                          {user.status.toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {user.deficits.length > 0 ? (
                          <div className="flex gap-1 flex-wrap">
                            {user.deficits.map((deficit, idx) => (
                              <Badge key={idx} variant="destructive" className="text-xs">
                                {deficit}
                              </Badge>
                            ))}
                          </div>
                        ) : (
                          <span className="text-muted-foreground">None</span>
                        )}
                      </TableCell>
                      <TableCell className="text-muted-foreground">{user.lastChecked}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Dietary Recommendations</CardTitle>
              <CardDescription>
                Manage and update dietary recommendations for users
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="new-recommendation">Add New Recommendation</Label>
                  <Textarea
                    id="new-recommendation"
                    placeholder="Enter dietary recommendation..."
                    value={recommendation}
                    onChange={(e) => setRecommendation(e.target.value)}
                  />
                  <Button onClick={handleAddRecommendation} className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Recommendation
                  </Button>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium">Current Recommendations</h4>
                  <div className="space-y-2">
                    {recommendations.map((rec, index) => (
                      <div
                        key={index}
                        className="p-4 border rounded-lg flex items-start justify-between gap-4"
                      >
                        <p className="text-sm flex-1">{rec}</p>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteRecommendation(index)}
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
