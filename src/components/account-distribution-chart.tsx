"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Wallet } from "lucide-react";

interface AccountData {
  id: string;
  account_type: string;
  account_number: string;
  balance: number;
  currency: string;
  status: string;
}

interface AccountDistributionChartProps {
  accounts: AccountData[];
  showBalances: boolean;
}

// Color palette for different account types/banks
const COLORS = [
  '#0088FE', // Blue
  '#00C49F', // Teal
  '#FFBB28', // Yellow
  '#FF8042', // Orange
  '#8884D8', // Purple
  '#82CA9D', // Green
  '#FFC658', // Gold
  '#FF7C7C', // Red
  '#8DD1E1', // Light Blue
  '#D084D0', // Pink
];

export function AccountDistributionChart({ accounts, showBalances }: AccountDistributionChartProps) {
  // Transform account data for the pie chart
  const chartData = accounts.map((account, index) => ({
    name: `${account.account_type} (${account.account_number.slice(-4)})`,
    value: account.balance,
    color: COLORS[index % COLORS.length],
    account_type: account.account_type,
    account_number: account.account_number,
    currency: account.currency
  }));

  // Calculate total balance
  const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);

  // Custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-background border rounded-lg shadow-lg p-3">
          <p className="text-sm font-medium">{data.name}</p>
          <div className="space-y-1">
            <p className="text-sm">
              <span className="text-muted-foreground">Balance: </span>
              <span className="font-medium">
                {showBalances ? `$${data.value.toLocaleString()}` : "••••••"}
              </span>
            </p>
            <p className="text-sm">
              <span className="text-muted-foreground">Type: </span>
              <span className="font-medium capitalize">{data.account_type}</span>
            </p>
            <p className="text-sm">
              <span className="text-muted-foreground">Currency: </span>
              <span className="font-medium">{data.currency}</span>
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  // Custom legend
  const renderCustomizedLabel = (entry: any) => {
    const RADIAN = Math.PI / 180;
    const radius = entry.innerRadius + (entry.outerRadius - entry.innerRadius) * 0.5;
    const x = entry.cx + radius * Math.cos(-entry.midAngle * RADIAN);
    const y = entry.cy + radius * Math.sin(-entry.midAngle * RADIAN);

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > entry.cx ? 'start' : 'end'} 
        dominantBaseline="central"
        fontSize={12}
        fontWeight="bold"
      >
        {showBalances ? `$${(entry.value / 1000).toFixed(0)}k` : "••••"}
      </text>
    );
  };

  if (accounts.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wallet className="h-5 w-5" />
            Account Distribution
          </CardTitle>
          <CardDescription>
            Your account balance distribution
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <Wallet className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-lg font-medium text-muted-foreground">No Accounts</p>
            <p className="text-sm text-muted-foreground mt-2">
              Add your first account to see the distribution chart
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wallet className="h-5 w-5" />
          Account Distribution
        </CardTitle>
        <CardDescription>
          Your account balance distribution across {accounts.length} account{accounts.length !== 1 ? 's' : ''}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={renderCustomizedLabel}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        {/* Legend */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          {chartData.map((entry, index) => (
            <div key={index} className="flex items-center gap-2 text-sm">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry.color }}
              ></div>
              <span className="text-muted-foreground">{entry.name}</span>
              <span className="font-medium ml-auto">
                {showBalances ? `$${entry.value.toLocaleString()}` : "••••••"}
              </span>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="mt-4 pt-4 border-t">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Total Balance:</span>
              <span className="font-medium ml-2">
                {showBalances ? `$${totalBalance.toLocaleString()}` : "••••••"}
              </span>
            </div>
            <div>
              <span className="text-muted-foreground">Accounts:</span>
              <span className="font-medium ml-2">{accounts.length}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
