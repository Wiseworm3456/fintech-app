"use client";

import { useState, useEffect } from 'react';
import { getDashboardSummary, getNetWorthHistory } from '@/lib/supabase/queries';
import { useAuth } from './use-auth';

interface DashboardData {
  accounts: any[];
  transactions: any[];
  investments: any[];
  totalBalance: number;
  investmentTotal: number;
  netWorth: number;
  unreadNotifications: number;
}

interface NetWorthDataPoint {
  date: string;
  netWorth: number;
  accounts: number;
  investments: number;
}

export function useDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState<DashboardData | null>(null);
  const [netWorthData, setNetWorthData] = useState<NetWorthDataPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user?.id) {
      setLoading(false);
      return;
    }

    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const [dashboardData, netWorthHistory] = await Promise.all([
          getDashboardSummary(user.id),
          getNetWorthHistory(user.id, 30)
        ]);
        
        setData(dashboardData);
        setNetWorthData(netWorthHistory);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [user?.id]);

  const refetch = async () => {
    if (!user?.id) return;
    
    try {
      setLoading(true);
      setError(null);
      
      const [dashboardData, netWorthHistory] = await Promise.all([
        getDashboardSummary(user.id),
        getNetWorthHistory(user.id, 30)
      ]);
      
      setData(dashboardData);
      setNetWorthData(netWorthHistory);
    } catch (err) {
      console.error('Error refetching dashboard data:', err);
      setError('Failed to refresh dashboard data');
    } finally {
      setLoading(false);
    }
  };

  return {
    data,
    netWorthData,
    loading,
    error,
    refetch
  };
}
