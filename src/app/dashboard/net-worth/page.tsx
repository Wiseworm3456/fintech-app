"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  TrendingUp, 
  TrendingDown,
  Eye, 
  EyeOff,
  RefreshCw,
  DollarSign,
  Wallet,
  Target,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { useState } from "react";
import { useDashboard } from "@/lib/hooks/use-dashboard";
import { NetWorthChart } from "@/components/net-worth-chart";

export default function NetWorthPage() {
  const [showBalances, setShowBalances] = useState(true);
  const { data, netWorthData, loading, error, refetch } = useDashboard();

  // Mock net worth breakdown data
  const netWorthBreakdown = [
    {
      category: "Cash & Savings",
      amount: 25000,
      percentage: 45,
      trend: "up",
      change: 2.5
    },
    {
      category: "Checking Accounts",
      amount: 15000,
      percentage: 27,
      trend: "up",
      change: 1.2
    },
    {
      category: "Emergency Fund",
      amount: 10000,
      percentage: 18,
      trend: "up",
      change: 0.8
    },
    {
      category: "Other Assets",
      amount: 5000,
      percentage: 10,
      trend: "down",
      change: -0.5
    }
  ];

  const totalNetWorth = netWorthBreakdown.reduce((sum, item) => sum + item.amount, 0);
  const monthlyChange = 1250; // Mock data
  const monthlyChangePercentage = 2.3;

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-64 mt-2" />
          </div>
          <Skeleton className="h-8 w-32" />
        </div>
        <Skeleton className="h-32 w-full" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Net Worth</h1>
            <p className="text-muted-foreground">
              Track your financial growth over time
            </p>
          </div>
          <Button 
            variant="outline" 
            size="sm"
            onClick={refetch}
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </div>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-red-600 mb-4">{error}</p>
              <Button onClick={refetch}>Try Again</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Net Worth</h1>
          <p className="text-muted-foreground">
            Track your financial growth and wealth accumulation
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setShowBalances(!showBalances)}
          >
            {showBalances ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {showBalances ? "Hide" : "Show"} Balances
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={refetch}
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Net Worth Summary */}
      <Card className="bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Total Net Worth
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold">
            {showBalances ? `$${totalNetWorth.toLocaleString()}` : "••••••"}
          </div>
          <div className="flex items-center gap-2 mt-2">
            {monthlyChange >= 0 ? (
              <TrendingUp className="h-4 w-4 text-green-200" />
            ) : (
              <TrendingDown className="h-4 w-4 text-red-200" />
            )}
            <span className="text-green-200">
              {monthlyChange >= 0 ? "+" : ""}${Math.abs(monthlyChange).toLocaleString()} 
              ({monthlyChangePercentage >= 0 ? "+" : ""}{monthlyChangePercentage}%) this month
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Net Worth Chart - Main Focus */}
      <NetWorthChart 
        data={netWorthData.length > 0 ? netWorthData : [
          { date: '2024-01-01', netWorth: 50000, accounts: 30000, investments: 20000 },
          { date: '2024-01-02', netWorth: 50100, accounts: 30100, investments: 20000 },
          { date: '2024-01-03', netWorth: 50250, accounts: 30250, investments: 20000 },
          { date: '2024-01-04', netWorth: 50300, accounts: 30300, investments: 20000 },
          { date: '2024-01-05', netWorth: 50450, accounts: 30450, investments: 20000 },
        ]} 
        showBalances={showBalances} 
      />

      {/* Net Worth Breakdown */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Asset Breakdown</CardTitle>
            <CardDescription>
              Your wealth distribution across different categories
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {netWorthBreakdown.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{item.category}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">
                        {showBalances ? `$${item.amount.toLocaleString()}` : "••••••"}
                      </span>
                      {item.trend === "up" ? (
                        <TrendingUp className="h-3 w-3 text-green-500" />
                      ) : (
                        <TrendingDown className="h-3 w-3 text-red-500" />
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-muted-foreground">{item.percentage}%</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {item.change >= 0 ? "+" : ""}{item.change}% from last month
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Net Worth Insights</CardTitle>
            <CardDescription>
              Key metrics and trends
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Monthly Growth</span>
                <span className="text-green-600 font-medium">
                  +${monthlyChange.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Growth Rate</span>
                <span className="text-green-600 font-medium">
                  +{monthlyChangePercentage}%
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Largest Asset</span>
                <span className="font-medium">Cash & Savings</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Diversification</span>
                <span className="font-medium">Good</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Risk Level</span>
                <Badge variant="outline" className="text-green-600 border-green-600">
                  Conservative
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Historical Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Historical Performance</CardTitle>
          <CardDescription>
            Track your net worth growth over different time periods
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">+12.5%</div>
              <div className="text-sm text-muted-foreground">This Year</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">+8.3%</div>
              <div className="text-sm text-muted-foreground">Last 6 Months</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">+2.3%</div>
              <div className="text-sm text-muted-foreground">This Month</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">+0.8%</div>
              <div className="text-sm text-muted-foreground">This Week</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Manage your net worth and track progress
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <ArrowUpRight className="h-6 w-6" />
              <span>Add Income</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <ArrowDownRight className="h-6 w-6" />
              <span>Record Expense</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <BarChart3 className="h-6 w-6" />
              <span>View Reports</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
