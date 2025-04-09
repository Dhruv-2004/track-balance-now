
import { useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { useTheme } from "@/components/theme-provider";
import { Moon, Sun, Monitor } from "lucide-react";

const Settings = () => {
  const { user, updateUserPreferences } = useAuth();
  const { toast } = useToast();
  const { theme, setTheme } = useTheme();
  
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [preferredCurrency, setPreferredCurrency] = useState(user?.preferredCurrency || "USD");
  
  const currencies = [
    { value: "USD", label: "US Dollar ($)" },
    { value: "EUR", label: "Euro (€)" },
    { value: "GBP", label: "British Pound (£)" },
    { value: "JPY", label: "Japanese Yen (¥)" },
    { value: "CAD", label: "Canadian Dollar ($)" },
    { value: "AUD", label: "Australian Dollar ($)" },
    { value: "CNY", label: "Chinese Yuan (¥)" },
    { value: "INR", label: "Indian Rupee (₹)" },
  ];
  
  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    
    updateUserPreferences({
      name,
      email,
      preferredCurrency,
    });
    
    toast({
      title: "Profile updated",
      description: "Your profile has been updated successfully.",
    });
  };
  
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account preferences and settings
        </p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Profile Settings</CardTitle>
          <CardDescription>
            Update your personal information
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleProfileUpdate} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="preferred-currency">Preferred Currency</Label>
              <Select
                value={preferredCurrency}
                onValueChange={setPreferredCurrency}
              >
                <SelectTrigger id="preferred-currency">
                  <SelectValue placeholder="Select currency" />
                </SelectTrigger>
                <SelectContent>
                  {currencies.map((currency) => (
                    <SelectItem key={currency.value} value={currency.value}>
                      {currency.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-sm text-muted-foreground">
                This will be used to display all monetary values in the app
              </p>
            </div>
            
            <Button type="submit">Save Profile</Button>
          </form>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>
            Customize how TrackFlow looks
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Theme</Label>
              <div className="grid grid-cols-3 gap-4">
                <Button
                  variant="outline"
                  className={`flex flex-col items-center justify-center h-24 ${
                    theme === "light" ? "border-2 border-primary" : ""
                  }`}
                  onClick={() => setTheme("light")}
                >
                  <Sun className="h-8 w-8 mb-2" />
                  <span>Light</span>
                </Button>
                
                <Button
                  variant="outline"
                  className={`flex flex-col items-center justify-center h-24 ${
                    theme === "dark" ? "border-2 border-primary" : ""
                  }`}
                  onClick={() => setTheme("dark")}
                >
                  <Moon className="h-8 w-8 mb-2" />
                  <span>Dark</span>
                </Button>
                
                <Button
                  variant="outline"
                  className={`flex flex-col items-center justify-center h-24 ${
                    theme === "system" ? "border-2 border-primary" : ""
                  }`}
                  onClick={() => setTheme("system")}
                >
                  <Monitor className="h-8 w-8 mb-2" />
                  <span>System</span>
                </Button>
              </div>
            </div>
          </div>
          
          <Separator />
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="notifications">Push Notifications</Label>
                <p className="text-sm text-muted-foreground">
                  Receive alerts about your budget and spending
                </p>
              </div>
              <Switch id="notifications" />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="email-notifications">Email Reports</Label>
                <p className="text-sm text-muted-foreground">
                  Receive weekly summary reports via email
                </p>
              </div>
              <Switch id="email-notifications" />
            </div>
          </div>
          
          <Separator />
          
          <div className="space-y-4">
            <Button variant="outline" className="w-full">Export All Data</Button>
            <Button variant="destructive" className="w-full">Clear All Data</Button>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>About TrackFlow</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h3 className="font-medium">Version</h3>
              <p className="text-sm text-muted-foreground">1.0.0</p>
            </div>
            
            <div>
              <h3 className="font-medium">Support</h3>
              <p className="text-sm text-muted-foreground">
                For help and support, contact us at{" "}
                <a href="mailto:support@trackflow.com" className="text-primary">
                  support@trackflow.com
                </a>
              </p>
            </div>
            
            <div>
              <h3 className="font-medium">Terms & Privacy</h3>
              <p className="text-sm text-muted-foreground">
                <a href="#" className="text-primary">Terms of Service</a>
                {" · "}
                <a href="#" className="text-primary">Privacy Policy</a>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;
