
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronRight, BarChart3, Receipt, Wallet } from "lucide-react";

const Landing = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header/Navigation */}
      <header className="border-b bg-background">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center">
            <div className="rounded-full bg-primary h-8 w-8 flex items-center justify-center text-primary-foreground font-semibold">
              TF
            </div>
            <h1 className="text-xl font-bold ml-2 text-foreground">TrackFlow</h1>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link to="/login">Login</Link>
            </Button>
            <Button asChild>
              <Link to="/register">Register</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero section */}
      <section className="flex-1 container py-12 md:py-24 lg:py-32 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1 space-y-4">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Manage your finances <span className="text-primary">with ease</span>
          </h1>
          <p className="text-xl text-muted-foreground md:max-w-[32rem]">
            Track expenses, monitor income, and visualize your financial journey with our powerful yet simple budget tracker.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg" asChild>
              <Link to="/register">
                Get Started
                <ChevronRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/login">Sign in to your account</Link>
            </Button>
          </div>
        </div>
        <div className="flex-1 flex justify-center">
          <div className="relative w-full max-w-md aspect-video rounded-lg bg-gradient-to-br from-primary/20 to-primary-foreground/5 flex items-center justify-center shadow-lg">
            <div className="absolute -top-4 -left-4 bg-white dark:bg-gray-900 shadow-lg rounded-lg p-4 flex items-center space-x-2 border">
              <BarChart3 className="h-5 w-5 text-primary" />
              <span className="font-medium">Track Spending</span>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-white dark:bg-gray-900 shadow-lg rounded-lg p-4 flex items-center space-x-2 border">
              <Receipt className="h-5 w-5 text-primary" />
              <span className="font-medium">Manage Budgets</span>
            </div>
            <Wallet className="h-16 w-16 text-primary" />
          </div>
        </div>
      </section>
      
      {/* Features section */}
      <section className="container py-12 md:py-24 bg-muted/50">
        <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Track Transactions",
              description: "Easily record income and expenses with customizable categories.",
              icon: Receipt,
            },
            {
              title: "Visual Reports",
              description: "Get clear visual insights into your spending habits and trends.",
              icon: BarChart3,
            },
            {
              title: "Budget Planning",
              description: "Set budgets and receive alerts when approaching limits.",
              icon: Wallet,
            },
          ].map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center space-y-4 p-6 rounded-lg bg-card">
              <div className="bg-primary/10 rounded-full p-4">
                <feature.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
      
      {/* CTA section */}
      <section className="container py-12 md:py-24 flex flex-col items-center text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to take control of your finances?</h2>
        <p className="text-xl text-muted-foreground mb-8 max-w-[42rem]">
          Join thousands of users who are already managing their money effectively with TrackFlow.
        </p>
        <Button size="lg" asChild>
          <Link to="/register">Create free account</Link>
        </Button>
      </section>
      
      {/* Footer */}
      <footer className="border-t bg-muted/20">
        <div className="container py-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <div className="rounded-full bg-primary h-8 w-8 flex items-center justify-center text-primary-foreground font-semibold">
              TF
            </div>
            <span className="ml-2 font-bold">TrackFlow</span>
          </div>
          <div className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} TrackFlow. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
