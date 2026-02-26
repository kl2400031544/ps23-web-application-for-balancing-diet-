import { useState } from "react";
import { Login } from "./components/Login";
import { Hero } from "./components/Hero";
import { UserDashboard } from "./components/UserDashboard";
import { AdminDashboard } from "./components/AdminDashboard";
import { Button } from "./components/ui/button";
import { Apple, Shield, Home, LogOut, User } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./components/ui/dropdown-menu";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<"user" | "admin" | null>(null);
  const [userName, setUserName] = useState("");
  const [activeView, setActiveView] = useState<"home" | "user" | "admin">("home");

  const handleLogin = (role: "user" | "admin", name: string) => {
    setIsAuthenticated(true);
    setUserRole(role);
    setUserName(name);
    setActiveView(role === "admin" ? "admin" : "home");
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
    setUserName("");
    setActiveView("home");
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Apple className="w-8 h-8 text-green-600" />
            <div>
              <h1 className="font-bold text-xl">NutriBalance</h1>
            </div>
          </div>
          <nav className="flex items-center gap-2">
            <Button
              variant={activeView === "home" ? "default" : "ghost"}
              onClick={() => setActiveView("home")}
            >
              <Home className="w-4 h-4 mr-2" />
              Home
            </Button>
            {userRole === "user" && (
              <Button
                variant={activeView === "user" ? "default" : "ghost"}
                onClick={() => setActiveView("user")}
              >
                <Apple className="w-4 h-4 mr-2" />
                My Dashboard
              </Button>
            )}
            {userRole === "admin" && (
              <Button
                variant={activeView === "admin" ? "default" : "ghost"}
                onClick={() => setActiveView("admin")}
              >
                <Shield className="w-4 h-4 mr-2" />
                Admin Portal
              </Button>
            )}
            
            <div className="flex items-center gap-2 ml-2 pl-2 border-l">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="gap-2">
                    {userRole === "admin" ? (
                      <Shield className="w-4 h-4" />
                    ) : (
                      <User className="w-4 h-4" />
                    )}
                    <span className="hidden md:inline">{userName}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{userName}</p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {userRole === "admin" ? "Administrator" : "User Account"}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-red-600 cursor-pointer">
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              
              <Button variant="destructive" onClick={handleLogout} className="gap-2">
                <LogOut className="w-4 h-4" />
                <span className="hidden md:inline">Logout</span>
              </Button>
            </div>
          </nav>
        </div>
      </header>

      <main className="container py-8">
        {activeView === "home" && <Hero />}
        {activeView === "user" && userRole === "user" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold">Welcome, {userName}!</h2>
              <p className="text-muted-foreground">
                Input your dietary habits and receive personalized nutrition recommendations
              </p>
            </div>
            <UserDashboard />
          </div>
        )}
        {activeView === "admin" && userRole === "admin" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold">Admin Portal</h2>
              <p className="text-muted-foreground">
                Manage nutritional data, dietary recommendations, and track user health
              </p>
            </div>
            <AdminDashboard />
          </div>
        )}
      </main>

      <footer className="border-t mt-16">
        <div className="container py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold mb-3">About NutriBalance</h3>
              <p className="text-sm text-muted-foreground">
                A comprehensive solution for balancing diets and detecting nutrient deficits in
                children and adolescents.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Key Features</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Dietary habit analysis</li>
                <li>• Nutrient deficit detection</li>
                <li>• Personalized diet plans</li>
                <li>• Health tracking</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Contact</h3>
              <p className="text-sm text-muted-foreground">
                Questions or feedback? Reach out to our support team for assistance.
              </p>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            © 2026 NutriBalance. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
