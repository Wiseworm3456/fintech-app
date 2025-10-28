"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Target, 
  Plus, 
  CheckCircle,
  Clock,
  DollarSign,
  Calendar,
  TrendingUp,
  AlertCircle
} from "lucide-react";
import { useState } from "react";

export default function GoalsPage() {
  const [showBalances, setShowBalances] = useState(true);

  // Mock goals data - will be replaced with real data from database
  const goalsData = [
    {
      id: "1",
      title: "Emergency Fund",
      description: "Build a 6-month emergency fund",
      targetAmount: 15000,
      currentAmount: 8500,
      targetDate: "2024-12-31",
      category: "Emergency",
      status: "active",
      priority: "high"
    },
    {
      id: "2",
      title: "Vacation to Europe",
      description: "Save for a 2-week European vacation",
      targetAmount: 5000,
      currentAmount: 3200,
      targetDate: "2024-08-15",
      category: "Travel",
      status: "active",
      priority: "medium"
    },
    {
      id: "3",
      title: "New Car",
      description: "Down payment for a new car",
      targetAmount: 8000,
      currentAmount: 8000,
      targetDate: "2024-06-01",
      category: "Transportation",
      status: "completed",
      priority: "high"
    },
    {
      id: "4",
      title: "Home Renovation",
      description: "Kitchen and bathroom renovation",
      targetAmount: 25000,
      currentAmount: 12000,
      targetDate: "2025-03-01",
      category: "Home",
      status: "active",
      priority: "low"
    },
    {
      id: "5",
      title: "Retirement Fund",
      description: "Additional retirement savings",
      targetAmount: 100000,
      currentAmount: 45000,
      targetDate: "2030-12-31",
      category: "Retirement",
      status: "active",
      priority: "high"
    }
  ];

  const activeGoals = goalsData.filter(goal => goal.status === "active");
  const completedGoals = goalsData.filter(goal => goal.status === "completed");
  const totalTargetAmount = activeGoals.reduce((sum, goal) => sum + goal.targetAmount, 0);
  const totalCurrentAmount = activeGoals.reduce((sum, goal) => sum + goal.currentAmount, 0);
  const overallProgress = totalTargetAmount > 0 ? (totalCurrentAmount / totalTargetAmount) * 100 : 0;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-600 bg-red-50";
      case "medium":
        return "text-yellow-600 bg-yellow-50";
      case "low":
        return "text-green-600 bg-green-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "active":
        return <Clock className="h-4 w-4 text-blue-600" />;
      default:
        return <AlertCircle className="h-4 w-4 text-gray-600" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getDaysRemaining = (targetDate: string) => {
    const today = new Date();
    const target = new Date(targetDate);
    const diffTime = target.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Financial Goals</h1>
          <p className="text-muted-foreground">
            Set and track your financial objectives
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Create Goal
        </Button>
      </div>

      {/* Goals Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Active Goals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeGoals.length}</div>
            <p className="text-xs text-muted-foreground">In progress</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedGoals.length}</div>
            <p className="text-xs text-muted-foreground">Achieved</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Target</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalTargetAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Across all goals</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Saved</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalCurrentAmount.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Progress made</p>
          </CardContent>
        </Card>
      </div>

      {/* Overall Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Overall Progress
          </CardTitle>
          <CardDescription>
            Your progress across all active goals
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Total Progress</span>
              <span className="text-sm text-muted-foreground">
                ${totalCurrentAmount.toLocaleString()} of ${totalTargetAmount.toLocaleString()}
              </span>
            </div>
            <Progress value={overallProgress} className="h-3" />
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {Math.round(overallProgress)}% complete
              </span>
              <span className="text-green-600">
                ${(totalTargetAmount - totalCurrentAmount).toLocaleString()} to go
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Active Goals */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Active Goals</h2>
        <div className="grid gap-4">
          {activeGoals.map((goal) => {
            const progress = (goal.currentAmount / goal.targetAmount) * 100;
            const daysRemaining = getDaysRemaining(goal.targetDate);
            
            return (
              <Card key={goal.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium">{goal.title}</h3>
                        {getStatusIcon(goal.status)}
                      </div>
                      <p className="text-sm text-muted-foreground">{goal.description}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getPriorityColor(goal.priority)}>
                        {goal.priority}
                      </Badge>
                      <Badge variant="outline">
                        {goal.category}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">
                        ${goal.currentAmount.toLocaleString()} of ${goal.targetAmount.toLocaleString()}
                      </span>
                    </div>
                    
                    <Progress value={progress} className="h-2" />
                    
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">
                        {Math.round(progress)}% complete
                      </span>
                      <div className="flex items-center gap-4">
                        <span className="text-muted-foreground">
                          Target: {formatDate(goal.targetDate)}
                        </span>
                        <span className={daysRemaining > 0 ? 'text-green-600' : 'text-red-600'}>
                          {daysRemaining > 0 ? `${daysRemaining} days left` : `${Math.abs(daysRemaining)} days overdue`}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Completed Goals */}
      {completedGoals.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Completed Goals</h2>
          <div className="grid gap-4">
            {completedGoals.map((goal) => (
              <Card key={goal.id} className="bg-green-50 border-green-200">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium">{goal.title}</h3>
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      </div>
                      <p className="text-sm text-muted-foreground">{goal.description}</p>
                    </div>
                    <Badge variant="outline" className="bg-green-100 text-green-800">
                      {goal.category}
                    </Badge>
                  </div>
                  
                  <div className="text-sm text-green-700">
                    <strong>Completed:</strong> {formatDate(goal.targetDate)} • 
                    <strong> Amount:</strong> ${goal.targetAmount.toLocaleString()}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Manage your financial goals
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <Plus className="h-6 w-6" />
              <span>Create Goal</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <DollarSign className="h-6 w-6" />
              <span>Add Savings</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <Calendar className="h-6 w-6" />
              <span>View Timeline</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
