
import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Receipt, BarChart3, Settings, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/auth-context";
import { ModeToggle } from "./mode-toggle";
import { Separator } from "./ui/separator";

const Sidebar = () => {
  const location = useLocation();
  const { user, logout } = useAuth();
  
  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Transactions", href: "/transactions", icon: Receipt },
    { name: "Reports", href: "/reports", icon: BarChart3 },
    { name: "Settings", href: "/settings", icon: Settings },
  ];
  
  const isActive = (path: string) => {
    return location.pathname === path;
  };
  
  const handleLogout = () => {
    logout();
    window.location.href = "/"; // Navigate to landing page after logout
  };
  
  return (
    <div className="flex flex-col w-64 border-r bg-card">
      <div className="p-4">
        <div className="flex items-center mb-8 mt-4">
          <div className="rounded-full bg-primary h-8 w-8 flex items-center justify-center text-primary-foreground font-semibold">
            TF
          </div>
          <h1 className="text-xl font-bold ml-2 text-foreground">TrackFlow</h1>
        </div>
        
        <div className="space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center px-4 py-2 text-sm rounded-md transition-colors ${
                  isActive(item.href) 
                    ? "bg-primary text-primary-foreground font-medium" 
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                <Icon className="mr-3 h-4 w-4" />
                {item.name}
              </Link>
            );
          })}
        </div>
      </div>
      
      <div className="mt-auto p-4">
        <Separator className="mb-4" />
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm font-medium">{user?.name}</p>
            <p className="text-xs text-muted-foreground">{user?.email}</p>
          </div>
          <ModeToggle />
        </div>
        
        <Button 
          variant="outline" 
          onClick={handleLogout} 
          className="w-full justify-start text-muted-foreground hover:text-foreground"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Log out
        </Button>
      </div>
    </div>
  );
};

export default Sidebar;
