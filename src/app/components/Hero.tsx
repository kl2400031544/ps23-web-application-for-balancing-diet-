import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { CheckCircle2, Users, Shield, Activity, Apple, Heart } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <div className="space-y-8">
      <div className="relative overflow-hidden rounded-lg">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1769972557849-3dcd59d84780?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwbnV0cml0aW9uJTIwZGlldCUyMGNvbG9yZnVsJTIwdmVnZXRhYmxlcyUyMGZydWl0c3xlbnwxfHx8fDE3NzE5MjYzNTd8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Nutrition and Diet Analysis"
          className="w-full h-auto object-cover rounded-lg"
        />
      </div>

      <div className="text-center space-y-4 py-8">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
          Balance Your Diet, Detect Nutrient Deficits
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          A comprehensive web application that helps analyze dietary habits and detect nutrient
          deficiencies, particularly in children and adolescents. Get personalized diet plans and
          timely interventions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-blue-100">
                <Activity className="w-6 h-6 text-blue-600" />
              </div>
              <CardTitle>Dietary Analysis</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Track your daily food intake and get real-time analysis of your nutritional habits
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-green-100">
                <Apple className="w-6 h-6 text-green-600" />
              </div>
              <CardTitle>Personalized Plans</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Receive customized diet recommendations based on your age, gender, and activity level
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-red-100">
                <Heart className="w-6 h-6 text-red-600" />
              </div>
              <CardTitle>Deficit Detection</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Identify nutrient deficiencies early and get timely interventions to improve health
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-purple-100">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <CardTitle>For All Ages</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Specially designed for children and adolescents, but suitable for all age groups
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-orange-100">
                <CheckCircle2 className="w-6 h-6 text-orange-600" />
              </div>
              <CardTitle>Evidence-Based</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              All recommendations based on scientific nutritional guidelines and research
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-teal-100">
                <Shield className="w-6 h-6 text-teal-600" />
              </div>
              <CardTitle>Admin Control</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Healthcare professionals can manage nutritional data and track patient health
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-8 border border-blue-100">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h2 className="text-3xl font-bold">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mt-6">
            <div className="space-y-3">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600" />
                For Users
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                  <span>Input your dietary habits and personal information</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                  <span>Receive personalized diet plans tailored to your needs</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                  <span>Monitor your nutrient intake with visual dashboards</span>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <Shield className="w-5 h-5 text-purple-600" />
                For Admins
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                  <span>Manage nutritional data and dietary recommendations</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                  <span>Update recommendations based on latest research</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                  <span>Track user health data and identify at-risk individuals</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
