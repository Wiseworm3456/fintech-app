"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown } from "lucide-react";

interface NetWorthDataPoint {
  date: string;
  netWorth: number;
  accounts: number;
  investments: number;
}

interface NetWorthChartProps {
  data: NetWorthDataPoint[];
  showBalances: boolean;
}

export function NetWorthChart({ data, showBalances }: NetWorthChartProps) {
  // Calculate trend
  const currentNetWorth = data[data.length - 1]?.netWorth || 0;
  const previousNetWorth = data[data.length - 2]?.netWorth || 0;
  const trend = currentNetWorth - previousNetWorth;
  const trendPercentage = previousNetWorth > 0 ? ((trend / previousNetWorth) * 100) : 0;

  // Custom tooltip formatter
  const formatTooltipValue = (value: number) => {
    return showBalances ? `$${value.toLocaleString()}` : "••••••";
  };

  // Custom tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background border rounded-lg shadow-lg p-3">
          <p className="text-sm font-medium">{label}</p>
          <div className="space-y-1">
            <p className="text-sm">
              <span className="text-muted-foreground">Net Worth: </span>
              <span className="font-medium">{formatTooltipValue(payload[0].value)}</span>
            </p>
            <p className="text-sm">
              <span className="text-muted-foreground">Accounts: </span>
              <span className="font-medium">{formatTooltipValue(payload[1].value)}</span>
            </p>
            <p className="text-sm">
              <span className="text-muted-foreground">Investments: </span>
              <span className="font-medium">{formatTooltipValue(payload[2].value)}</span>
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              Net Worth Trend
              {trend >= 0 ? (
                <TrendingUp className="h-4 w-4 text-green-500" />
              ) : (
                <TrendingDown className="h-4 w-4 text-red-500" />
              )}
            </CardTitle>
            <CardDescription>
              Track your financial growth over time
            </CardDescription>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">
              {showBalances ? `$${currentNetWorth.toLocaleString()}` : "••••••"}
            </div>
            <div className={`text-sm ${trend >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {trend >= 0 ? '+' : ''}{showBalances ? `$${Math.abs(trend).toLocaleString()}` : '••••'} 
              ({trendPercentage >= 0 ? '+' : ''}{trendPercentage.toFixed(1)}%)
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 12 }}
                tickLine={{ stroke: 'hsl(var(--muted-foreground))' }}
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                tickLine={{ stroke: 'hsl(var(--muted-foreground))' }}
                tickFormatter={(value) => showBalances ? `$${(value / 1000).toFixed(0)}k` : '••••'}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="netWorth" 
                stroke="hsl(var(--primary))" 
                strokeWidth={3}
                dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: 'hsl(var(--primary))', strokeWidth: 2 }}
              />
              <Line 
                type="monotone" 
                dataKey="accounts" 
                stroke="hsl(var(--chart-1))" 
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
              />
              <Line 
                type="monotone" 
                dataKey="investments" 
                stroke="hsl(var(--chart-2))" 
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-center gap-6 mt-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-primary"></div>
            <span>Total Net Worth</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-chart-1 border-dashed border"></div>
            <span>Accounts</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-0.5 bg-chart-2 border-dashed border"></div>
            <span>Investments</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
