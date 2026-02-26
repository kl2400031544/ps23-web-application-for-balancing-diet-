import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Apple, User, Shield, ArrowRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

interface LoginProps {
  onLogin: (role: "user" | "admin", name: string) => void;
}

export function Login({ onLogin }: LoginProps) {
  const [selectedRole, setSelectedRole] = useState<"user" | "admin" | null>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const handleRoleSelection = (role: "user" | "admin") => {
    setSelectedRole(role);
    setUsername("");
    setPassword("");
    setName("");
  };

  const handleLogin = () => {
    if (selectedRole && username && password) {
      // Simple validation - in a real app, this would check against a backend
      if (selectedRole === "admin" && username === "admin" && password === "admin123") {
        onLogin("admin", "Administrator");
      } else if (selectedRole === "user" && username && password) {
        onLogin("user", name || username);
      } else {
        alert("Invalid credentials. Please check your username and password.");
      }
    }
  };

  if (!selectedRole) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 flex items-center justify-center p-4">
        <div className="max-w-4xl w-full space-y-8">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-3">
              <Apple className="w-12 h-12 text-green-600" />
              <div>
                <h1 className="text-4xl font-bold">NutriBalance</h1>
              </div>
            </div>
            <p className="text-xl text-muted-foreground">
              Balance Your Diet, Detect Nutrient Deficits
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card
              className="cursor-pointer transition-all hover:shadow-lg hover:border-green-500 border-2"
              onClick={() => handleRoleSelection("user")}
            >
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <User className="w-8 h-8 text-green-600" />
                </div>
                <CardTitle className="text-2xl">User Portal</CardTitle>
                <CardDescription>
                  Track your diet and get personalized nutrition recommendations
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 text-green-600" />
                    <span>Track daily meals and nutrition</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 text-green-600" />
                    <span>Analyze nutrient deficits</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 text-green-600" />
                    <span>Get personalized diet plans</span>
                  </div>
                </div>
                <Button className="w-full" size="lg">
                  Continue as User
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>

            <Card
              className="cursor-pointer transition-all hover:shadow-lg hover:border-blue-500 border-2"
              onClick={() => handleRoleSelection("admin")}
            >
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Shield className="w-8 h-8 text-blue-600" />
                </div>
                <CardTitle className="text-2xl">Admin Portal</CardTitle>
                <CardDescription>
                  Manage nutritional data and monitor user health
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 text-blue-600" />
                    <span>Manage nutritional database</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 text-blue-600" />
                    <span>Monitor user health data</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ArrowRight className="w-4 h-4 text-blue-600" />
                    <span>Update dietary recommendations</span>
                  </div>
                </div>
                <Button className="w-full" size="lg" variant="secondary">
                  Continue as Admin
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="text-center text-sm text-muted-foreground">
            <p>Select your role to continue</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-green-100 to-blue-100 rounded-full flex items-center justify-center mb-4">
            {selectedRole === "user" ? (
              <User className="w-8 h-8 text-green-600" />
            ) : (
              <Shield className="w-8 h-8 text-blue-600" />
            )}
          </div>
          <CardTitle className="text-2xl">
            {selectedRole === "user" ? "User Login" : "Admin Login"}
          </CardTitle>
          <CardDescription>
            {selectedRole === "user"
              ? "Enter your credentials to access your nutrition dashboard"
              : "Enter admin credentials to manage the system"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {selectedRole === "user" && (
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input
              id="username"
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Button onClick={handleLogin} className="w-full" size="lg">
              Login
            </Button>
            <Button
              onClick={() => setSelectedRole(null)}
              variant="ghost"
              className="w-full"
            >
              Back to Role Selection
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
