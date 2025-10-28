"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  BarChart3, 
  Plus, 
  AlertTriangle,
  CheckCircle,
  DollarSign,
  Calendar,
  Target
} from "lucide-react";
import { useState } from "react";

export default function BudgetsPage() {
  const [showBalances, setShowBalances] = useState(true);

  // Mock budget data - will be replaced with real data from database
  const budgetData = [
    {
      id: "1",
      category: "Food & Dining",
      budgeted: 500,
      spent: 320,
      remaining: 180,
      percentage: 64,
      status: "on-track"
    },
    {
      id: "2",
      category: "Transportation",
      budgeted: 300,
      spent: 280,
      remaining: 20,
      percentage: 93,
      status: "warning"
    },
    {
      id: "3",
      category: "Entertainment",
      budgeted: 200,
      spent: 250,
      remaining: -50,
      percentage: 125,
      status: "over-budget"
    },
    {
      id: "4",
      category: "Utilities",
      budgeted: 150,
      spent: 145,
      remaining: 5,
      percentage: 97,
      status: "on-track"
    },
    {
      id: "5",
      category: "Shopping",
      budgeted: 400,
      spent: 180,
      remaining: 220,
      percentage: 45,
      status: "on-track"
    }
  ];

  const totalBudgeted = budgetData.reduce((sum, budget) => sum + budget.budgeted, 0);
  const totalSpent = budgetData.reduce((sum, budget) => sum + budget.spent, 0);
  const totalRemaining = totalBudgeted - totalSpent;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "on-track":
        return "text-green-600";
      case "warning":
        return "text-yellow-600";
      case "over-budget":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "on-track":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
      case "over-budget":
        return <AlertTriangle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Budgets</h1>
          <p className="text-muted-foreground">
            Track your spending and stay within budget
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Create Budget
        </Button>
      </div>

      {/* Budget Overview */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Budgeted</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalBudgeted.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalSpent.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Remaining</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${totalRemaining >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              ${Math.abs(totalRemaining).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              {totalRemaining >= 0 ? 'Available' : 'Over budget'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Overall Budget Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Overall Budget Progress
          </CardTitle>
          <CardDescription>
            Your spending progress for this month
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Monthly Budget</span>
              <span className="text-sm text-muted-foreground">
                ${totalSpent.toLocaleString()} of ${totalBudgeted.toLocaleString()}
              </span>
            </div>
            <Progress 
              value={(totalSpent / totalBudgeted) * 100} 
              className="h-2"
            />
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {Math.round((totalSpent / totalBudgeted) * 100)}% used
              </span>
              <span className={totalRemaining >= 0 ? 'text-green-600' : 'text-red-600'}>
                {totalRemaining >= 0 ? `$${totalRemaining.toLocaleString()} left` : `$${Math.abs(totalRemaining).toLocaleString()} over`}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Budget Categories */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Budget Categories</h2>
        <div className="grid gap-4">
          {budgetData.map((budget) => (
            <Card key={budget.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <h3 className="font-medium">{budget.category}</h3>
                    {getStatusIcon(budget.status)}
                  </div>
                  <Badge variant={budget.status === "over-budget" ? "destructive" : "secondary"}>
                    {budget.status.replace("-", " ")}
                  </Badge>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium">
                      ${budget.spent.toLocaleString()} of ${budget.budgeted.toLocaleString()}
                    </span>
                  </div>
                  
                  <Progress value={budget.percentage} className="h-2" />
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      {budget.percentage}% used
                    </span>
                    <span className={getStatusColor(budget.status)}>
                      {budget.remaining >= 0 
                        ? `$${budget.remaining.toLocaleString()} left`
                        : `$${Math.abs(budget.remaining).toLocaleString()} over`
                      }
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Manage your budgets and track expenses
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <Plus className="h-6 w-6" />
              <span>Add Expense</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <Target className="h-6 w-6" />
              <span>Set Budget</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <Calendar className="h-6 w-6" />
              <span>View Reports</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
