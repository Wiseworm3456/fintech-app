"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  CreditCard, 
  PiggyBank, 
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  EyeOff,
  RefreshCw
} from "lucide-react";
import { useState } from "react";
import { useDashboard } from "@/lib/hooks/use-dashboard";
import { NetWorthChart } from "@/components/net-worth-chart";

export default function OverviewPage() {
  const [showBalances, setShowBalances] = useState(true);
  const { data, netWorthData, loading, error, refetch } = useDashboard();

  // Format account number for display
  const formatAccountNumber = (accountNumber: string) => {
    return `****${accountNumber.slice(-4)}`;
  };

  // Format date for display
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Get transaction type for display
  const getTransactionType = (transaction: any) => {
    if (transaction.from_account_id && transaction.to_account_id) {
      return 'transfer';
    } else if (transaction.from_account_id) {
      return 'debit';
    } else {
      return 'credit';
    }
  };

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
            <h1 className="text-3xl font-bold tracking-tight">Flowbit Overview</h1>
            <p className="text-muted-foreground">
              Welcome back! Here's your financial overview.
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
          <h1 className="text-3xl font-bold tracking-tight">Flowbit Overview</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's your financial overview.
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

      {/* Total Balance Card */}
      <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Total Balance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold">
            {showBalances ? `$${data?.totalBalance.toLocaleString() || '0'}` : "••••••"}
          </div>
          <p className="text-blue-100 mt-2">
            Across all accounts
          </p>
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

      {/* Accounts Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {data?.accounts.map((account) => (
          <Card key={account.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium capitalize">
                {account.account_type} Account
              </CardTitle>
              <Badge variant="secondary">
                {formatAccountNumber(account.account_number)}
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {showBalances ? `$${account.balance.toLocaleString()}` : "••••••"}
              </div>
              <div className="flex items-center text-xs text-muted-foreground mt-1">
                <span className="text-green-500">
                  {account.currency}
                </span>
                <span className="ml-1">• {account.status}</span>
              </div>
            </CardContent>
          </Card>
        )) || []}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Manage your finances with these quick actions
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
              <span>Add Expense</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col gap-2">
              <CreditCard className="h-6 w-6" />
              <span>Pay Bills</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Transactions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Recent Transactions
          </CardTitle>
          <CardDescription>
            Your latest financial activity
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data?.transactions.map((transaction) => {
              const transactionType = getTransactionType(transaction);
              return (
                <div key={transaction.id} className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">{transaction.description || 'Transaction'}</p>
                    <p className="text-xs text-muted-foreground">{formatDate(transaction.created_at)}</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-medium ${
                      transactionType === "credit" ? "text-green-600" : "text-red-600"
                    }`}>
                      {transactionType === "credit" ? "+" : ""}${Math.abs(transaction.amount).toLocaleString()}
                    </p>
                    <Badge variant="outline" className="text-xs">
                      {transaction.status}
                    </Badge>
                  </div>
                </div>
              );
            }) || []}
            {(!data?.transactions || data.transactions.length === 0) && (
              <p className="text-sm text-muted-foreground text-center py-4">
                No recent transactions
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
