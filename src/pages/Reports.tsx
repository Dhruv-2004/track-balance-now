
import { useState } from "react";
import { useTransactions, Transaction } from "@/contexts/transaction-context";
import { useAuth } from "@/contexts/auth-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { DownloadIcon, CalendarIcon } from "lucide-react";

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
} from "recharts";

const Reports = () => {
  const { transactions } = useTransactions();
  const { user } = useAuth();
  const [timeRange, setTimeRange] = useState<"month" | "year" | "all">("month");
  
  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: user?.preferredCurrency || 'USD',
    }).format(amount);
  };
  
  // Filter transactions based on selected time range
  const filteredTransactions = (() => {
    const now = new Date();
    
    if (timeRange === "month") {
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      return transactions.filter(
        (t) => new Date(t.date) >= startOfMonth
      );
    } else if (timeRange === "year") {
      const startOfYear = new Date(now.getFullYear(), 0, 1);
      return transactions.filter(
        (t) => new Date(t.date) >= startOfYear
      );
    }
    
    return transactions;
  })();
  
  // Calculate total income and expenses
  const totalIncome = filteredTransactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
    
  const totalExpenses = filteredTransactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
  
  // Prepare income vs expenses over time data
  const timeSeriesData = (() => {
    const data: Record<string, { income: number; expenses: number; date: string }> = {};
    
    // Group by date
    filteredTransactions.forEach((t) => {
      // Use different grouping based on time range
      let dateKey;
      
      if (timeRange === "month") {
        // Daily for month view
        dateKey = t.date;
      } else if (timeRange === "year") {
        // Monthly for year view
        const date = new Date(t.date);
        dateKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      } else {
        // Monthly for all time view
        const date = new Date(t.date);
        dateKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      }
      
      if (!data[dateKey]) {
        data[dateKey] = { income: 0, expenses: 0, date: dateKey };
      }
      
      if (t.type === "income") {
        data[dateKey].income += t.amount;
      } else {
        data[dateKey].expenses += t.amount;
      }
    });
    
    // Convert to array and sort by date
    return Object.values(data).sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  })();
  
  // Prepare data for expenses by category
  const expensesByCategory = filteredTransactions
    .filter((t) => t.type === "expense")
    .reduce((acc: Record<string, number>, t: Transaction) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});
  
  const pieChartData = Object.entries(expensesByCategory)
    .map(([name, value]) => ({
      name,
      value,
    }))
    .sort((a, b) => b.value - a.value);
  
  // Colors for categories
  const COLORS = [
    "#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8", 
    "#82CA9D", "#A4DE6C", "#D0ED57", "#FFC658"
  ];
  
  // Prepare data for the category breakdown table
  const categoryBreakdown = Object.entries(expensesByCategory)
    .map(([category, amount]) => ({
      category,
      amount,
      percentage: (amount / totalExpenses) * 100,
    }))
    .sort((a, b) => b.amount - a.amount);
  
  // Function to export data as CSV
  const exportCSV = () => {
    // Convert transactions to CSV format
    const headers = "Date,Type,Category,Amount,Description\n";
    const csvContent = filteredTransactions.reduce((content, t) => {
      return content + `${t.date},${t.type},${t.category},${t.amount},"${t.description.replace(/"/g, '""')}"\n`;
    }, headers);
    
    // Create download link
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `trackflow_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  // Format X-axis labels based on time range
  const formatXAxis = (dateStr: any, index: number): string => {
    if (timeRange === "month") {
      // For month view, show day of month
      return new Date(dateStr).getDate().toString();
    } else if (timeRange === "year" || timeRange === "all") {
      // For year and all time view, show month abbreviation
      const date = new Date(dateStr + "-01"); // Add day for month keys
      return date.toLocaleDateString('en-US', { month: 'short' });
    }
    return dateStr.toString();
  };
  
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
          <p className="text-muted-foreground">
            Analyze your financial activities over time
          </p>
        </div>
        <Button onClick={exportCSV} className="mt-4 sm:mt-0">
          <DownloadIcon className="mr-2 h-4 w-4" />
          Export CSV
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="stats-card md:col-span-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Income</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">
              {formatCurrency(totalIncome)}
            </div>
          </CardContent>
        </Card>
        
        <Card className="stats-card md:col-span-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Expenses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-500">
              {formatCurrency(totalExpenses)}
            </div>
          </CardContent>
        </Card>
        
        <Card className="stats-card md:col-span-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Savings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${totalIncome - totalExpenses >= 0 ? "text-green-500" : "text-red-500"}`}>
              {formatCurrency(totalIncome - totalExpenses)}
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
            <div>
              <CardTitle>Financial Overview</CardTitle>
              <CardDescription className="mt-1">
                Analyze your income and expenses over time
              </CardDescription>
            </div>
            <div className="flex items-center mt-4 sm:mt-0">
              <CalendarIcon className="mr-2 h-4 w-4 text-muted-foreground" />
              {/* Wrap the TabsList in a Tabs component with a default value */}
              <Tabs defaultValue={timeRange}>
                <TabsList>
                  <TabsTrigger 
                    value="month" 
                    onClick={() => setTimeRange("month")}
                    className={timeRange === "month" ? "bg-primary text-primary-foreground" : ""}
                  >
                    Month
                  </TabsTrigger>
                  <TabsTrigger 
                    value="year" 
                    onClick={() => setTimeRange("year")}
                    className={timeRange === "year" ? "bg-primary text-primary-foreground" : ""}
                  >
                    Year
                  </TabsTrigger>
                  <TabsTrigger 
                    value="all" 
                    onClick={() => setTimeRange("all")}
                    className={timeRange === "all" ? "bg-primary text-primary-foreground" : ""}
                  >
                    All Time
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <Tabs defaultValue="line">
              <TabsList className="mb-4">
                <TabsTrigger value="line">Line Chart</TabsTrigger>
                <TabsTrigger value="bar">Bar Chart</TabsTrigger>
              </TabsList>
              <TabsContent value="line">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={timeSeriesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="date" 
                      tickFormatter={formatXAxis}
                    />
                    <YAxis />
                    <Tooltip 
                      formatter={(value: number) => [formatCurrency(value), "Amount"]} 
                      labelFormatter={(label) => {
                        if (timeRange === "month") {
                          return new Date(label).toLocaleDateString();
                        } else {
                          return new Date(label + "-01").toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
                        }
                      }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="income"
                      stroke="#34D399"
                      strokeWidth={2}
                      name="Income"
                      dot={{ r: 4 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="expenses"
                      stroke="#F87171"
                      strokeWidth={2}
                      name="Expenses"
                      dot={{ r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </TabsContent>
              <TabsContent value="bar">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={timeSeriesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="date" 
                      tickFormatter={formatXAxis}
                    />
                    <YAxis />
                    <Tooltip 
                      formatter={(value: number) => [formatCurrency(value), "Amount"]} 
                      labelFormatter={(label) => {
                        if (timeRange === "month") {
                          return new Date(label).toLocaleDateString();
                        } else {
                          return new Date(label + "-01").toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
                        }
                      }}
                    />
                    <Legend />
                    <Bar dataKey="income" name="Income" fill="#34D399" />
                    <Bar dataKey="expenses" name="Expenses" fill="#F87171" />
                  </BarChart>
                </ResponsiveContainer>
              </TabsContent>
            </Tabs>
          </div>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Expense Categories</CardTitle>
            <CardDescription>
              Breakdown of your expenses by category
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                  >
                    {pieChartData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={COLORS[index % COLORS.length]} 
                      />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => [formatCurrency(value), "Amount"]} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Category Breakdown</CardTitle>
            <CardDescription>
              Detailed analysis of your spending by category
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="max-h-64 overflow-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2">Category</th>
                    <th className="text-right py-2">Amount</th>
                    <th className="text-right py-2">Percentage</th>
                  </tr>
                </thead>
                <tbody>
                  {categoryBreakdown.map((item, index) => (
                    <tr key={index} className="border-b border-border">
                      <td className="py-2">{item.category}</td>
                      <td className="text-right">{formatCurrency(item.amount)}</td>
                      <td className="text-right">{item.percentage.toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Reports;
