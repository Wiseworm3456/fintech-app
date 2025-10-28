import { createClient } from './client';
import { Database } from '@/types/supabase';

type Tables = Database['public']['Tables'];
type UserProfile = Tables['user_profiles']['Row'];
type Account = Tables['accounts']['Row'];
type Transaction = Tables['transactions']['Row'];
type Investment = Tables['investments']['Row'];
type Notification = Tables['notifications']['Row'];

const supabase = createClient();

// User Profile Queries
export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  const { data, error } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('Error fetching user profile:', error);
    return null;
  }

  return data;
}

export async function createUserProfile(profileData: {
  id: string;
  email: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
  date_of_birth?: string;
  address?: any;
}): Promise<UserProfile | null> {
  const { data, error } = await supabase
    .from('user_profiles')
    .insert(profileData)
    .select()
    .single();

  if (error) {
    console.error('Error creating user profile:', error);
    return null;
  }

  return data;
}

export async function updateUserProfile(userId: string, updates: Partial<UserProfile>): Promise<UserProfile | null> {
  const { data, error } = await supabase
    .from('user_profiles')
    .update(updates)
    .eq('id', userId)
    .select()
    .single();

  if (error) {
    console.error('Error updating user profile:', error);
    return null;
  }

  return data;
}

// Account Queries
export async function getUserAccounts(userId: string): Promise<Account[]> {
  const { data, error } = await supabase
    .from('accounts')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching user accounts:', error);
    return [];
  }

  return data || [];
}

export async function getAccountById(accountId: string): Promise<Account | null> {
  const { data, error } = await supabase
    .from('accounts')
    .select('*')
    .eq('id', accountId)
    .single();

  if (error) {
    console.error('Error fetching account:', error);
    return null;
  }

  return data;
}

export async function createAccount(accountData: {
  user_id: string;
  account_type: 'checking' | 'savings' | 'investment' | 'credit';
  account_number: string;
  balance?: number;
  currency?: string;
}): Promise<Account | null> {
  const { data, error } = await supabase
    .from('accounts')
    .insert(accountData)
    .select()
    .single();

  if (error) {
    console.error('Error creating account:', error);
    return null;
  }

  return data;
}

// Transaction Queries
export async function getUserTransactions(userId: string, limit: number = 10): Promise<Transaction[]> {
  const { data, error } = await supabase
    .from('transactions')
    .select(`
      *,
      from_account:accounts!from_account_id(user_id),
      to_account:accounts!to_account_id(user_id)
    `)
    .or(`from_account.user_id.eq.${userId},to_account.user_id.eq.${userId}`)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching transactions:', error);
    return [];
  }

  return data || [];
}

export async function getAccountTransactions(accountId: string, limit: number = 10): Promise<Transaction[]> {
  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .or(`from_account_id.eq.${accountId},to_account_id.eq.${accountId}`)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching account transactions:', error);
    return [];
  }

  return data || [];
}

export async function createTransaction(transactionData: {
  from_account_id?: string;
  to_account_id?: string;
  amount: number;
  currency?: string;
  transaction_type: 'deposit' | 'withdrawal' | 'transfer' | 'payment' | 'refund';
  description?: string;
  reference?: string;
  metadata?: any;
}): Promise<Transaction | null> {
  const { data, error } = await supabase
    .from('transactions')
    .insert(transactionData)
    .select()
    .single();

  if (error) {
    console.error('Error creating transaction:', error);
    return null;
  }

  return data;
}

// Investment Queries
export async function getUserInvestments(userId: string): Promise<Investment[]> {
  const { data, error } = await supabase
    .from('investments')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching investments:', error);
    return [];
  }

  return data || [];
}

export async function createInvestment(investmentData: {
  user_id: string;
  account_id: string;
  investment_type: 'stocks' | 'bonds' | 'crypto' | 'mutual_funds' | 'etf';
  symbol: string;
  quantity: number;
  purchase_price: number;
}): Promise<Investment | null> {
  const { data, error } = await supabase
    .from('investments')
    .insert(investmentData)
    .select()
    .single();

  if (error) {
    console.error('Error creating investment:', error);
    return null;
  }

  return data;
}

// Notification Queries
export async function getUserNotifications(userId: string, limit: number = 10): Promise<Notification[]> {
  const { data, error } = await supabase
    .from('notifications')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching notifications:', error);
    return [];
  }

  return data || [];
}

export async function markNotificationAsRead(notificationId: string): Promise<boolean> {
  const { error } = await supabase
    .from('notifications')
    .update({ is_read: true })
    .eq('id', notificationId);

  if (error) {
    console.error('Error marking notification as read:', error);
    return false;
  }

  return true;
}

export async function createNotification(notificationData: {
  user_id: string;
  title: string;
  message: string;
  type: 'transaction' | 'security' | 'account' | 'investment' | 'system';
  metadata?: any;
}): Promise<Notification | null> {
  const { data, error } = await supabase
    .from('notifications')
    .insert(notificationData)
    .select()
    .single();

  if (error) {
    console.error('Error creating notification:', error);
    return null;
  }

  return data;
}

// Dashboard Summary Queries
export async function getDashboardSummary(userId: string) {
  try {
    // Get user accounts
    const accounts = await getUserAccounts(userId);
    
    // Get recent transactions
    const transactions = await getUserTransactions(userId, 5);
    
    // Get investments
    const investments = await getUserInvestments(userId);
    
    // Get unread notifications count
    const { count: unreadNotifications } = await supabase
      .from('notifications')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('is_read', false);

    // Calculate total balance
    const totalBalance = accounts.reduce((sum, account) => sum + (account.balance || 0), 0);

    // Calculate investment total
    const investmentTotal = investments.reduce((sum, investment) => {
      return sum + ((investment.current_price || investment.purchase_price) * investment.quantity);
    }, 0);

    // Calculate net worth
    const netWorth = totalBalance + investmentTotal;

    return {
      accounts,
      transactions,
      investments,
      totalBalance,
      investmentTotal,
      netWorth,
      unreadNotifications: unreadNotifications || 0
    };
  } catch (error) {
    console.error('Error fetching dashboard summary:', error);
    return {
      accounts: [],
      transactions: [],
      investments: [],
      totalBalance: 0,
      investmentTotal: 0,
      netWorth: 0,
      unreadNotifications: 0
    };
  }
}

// Net Worth History Query
export async function getNetWorthHistory(userId: string, days: number = 30) {
  try {
    // Get transactions for the last N days
    const { data: transactions, error } = await supabase
      .from('transactions')
      .select(`
        *,
        from_account:accounts!from_account_id(user_id),
        to_account:accounts!to_account_id(user_id)
      `)
      .or(`from_account.user_id.eq.${userId},to_account.user_id.eq.${userId}`)
      .gte('created_at', new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString())
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching net worth history:', error);
      return [];
    }

    // Generate daily net worth data
    const netWorthData = [];
    const currentDate = new Date();
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(currentDate);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      // Calculate net worth for this date
      const dayTransactions = transactions?.filter(t => 
        t.created_at.startsWith(dateStr)
      ) || [];
      
      // Simple calculation - in a real app, you'd want more sophisticated tracking
      const dayNetWorth = 50000 + (dayTransactions.length * 100); // Mock calculation
      const dayAccounts = 30000 + (dayTransactions.length * 50);
      const dayInvestments = 20000 + (dayTransactions.length * 50);
      
      netWorthData.push({
        date: dateStr,
        netWorth: dayNetWorth,
        accounts: dayAccounts,
        investments: dayInvestments
      });
    }

    return netWorthData;
  } catch (error) {
    console.error('Error generating net worth history:', error);
    return [];
  }
}

// Budget Queries
export async function getUserBudgets(userId: string) {
  // This would query a budgets table when implemented
  // For now, return mock data structure
  return [];
}

export async function createBudget(budgetData: {
  user_id: string;
  category: string;
  budgeted_amount: number;
  period: 'monthly' | 'weekly' | 'yearly';
  start_date: string;
  end_date?: string;
}): Promise<any> {
  // This would insert into a budgets table when implemented
  console.log('Creating budget:', budgetData);
  return null;
}

// Goal Queries
export async function getUserGoals(userId: string) {
  // This would query a goals table when implemented
  // For now, return mock data structure
  return [];
}

export async function createGoal(goalData: {
  user_id: string;
  title: string;
  description: string;
  target_amount: number;
  current_amount: number;
  target_date: string;
  category: string;
  priority: 'high' | 'medium' | 'low';
}): Promise<any> {
  // This would insert into a goals table when implemented
  console.log('Creating goal:', goalData);
  return null;
}

export async function updateGoalProgress(goalId: string, amount: number): Promise<boolean> {
  // This would update goal progress when implemented
  console.log('Updating goal progress:', goalId, amount);
  return true;
}

// Expense Tracking Queries
export async function getExpensesByCategory(userId: string, startDate?: string, endDate?: string) {
  try {
    const { data: transactions, error } = await supabase
      .from('transactions')
      .select(`
        *,
        from_account:accounts!from_account_id(user_id),
        to_account:accounts!to_account_id(user_id)
      `)
      .or(`from_account.user_id.eq.${userId},to_account.user_id.eq.${userId}`)
      .eq('transaction_type', 'withdrawal')
      .gte('created_at', startDate || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString())
      .lte('created_at', endDate || new Date().toISOString())
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching expenses:', error);
      return [];
    }

    return transactions || [];
  } catch (error) {
    console.error('Error fetching expenses by category:', error);
    return [];
  }
}

export async function getMonthlySpending(userId: string, year: number, month: number) {
  try {
    const startDate = new Date(year, month - 1, 1).toISOString();
    const endDate = new Date(year, month, 0).toISOString();

    const { data: transactions, error } = await supabase
      .from('transactions')
      .select(`
        *,
        from_account:accounts!from_account_id(user_id),
        to_account:accounts!to_account_id(user_id)
      `)
      .or(`from_account.user_id.eq.${userId},to_account.user_id.eq.${userId}`)
      .eq('transaction_type', 'withdrawal')
      .gte('created_at', startDate)
      .lte('created_at', endDate);

    if (error) {
      console.error('Error fetching monthly spending:', error);
      return [];
    }

    return transactions || [];
  } catch (error) {
    console.error('Error fetching monthly spending:', error);
    return [];
  }
}

// Cash Flow Analysis
export async function getCashFlowAnalysis(userId: string, days: number = 30) {
  try {
    const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
    const endDate = new Date().toISOString();

    const { data: transactions, error } = await supabase
      .from('transactions')
      .select(`
        *,
        from_account:accounts!from_account_id(user_id),
        to_account:accounts!to_account_id(user_id)
      `)
      .or(`from_account.user_id.eq.${userId},to_account.user_id.eq.${userId}`)
      .gte('created_at', startDate)
      .lte('created_at', endDate)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching cash flow data:', error);
      return { income: 0, expenses: 0, netFlow: 0, transactions: [] };
    }

    const income = transactions?.filter(t => t.transaction_type === 'deposit')
      .reduce((sum, t) => sum + t.amount, 0) || 0;
    
    const expenses = transactions?.filter(t => t.transaction_type === 'withdrawal')
      .reduce((sum, t) => sum + t.amount, 0) || 0;

    return {
      income,
      expenses,
      netFlow: income - expenses,
      transactions: transactions || []
    };
  } catch (error) {
    console.error('Error analyzing cash flow:', error);
    return { income: 0, expenses: 0, netFlow: 0, transactions: [] };
  }
}

// Security Log Queries
export async function logSecurityEvent(eventData: {
  user_id?: string;
  action: string;
  ip_address?: string;
  user_agent?: string;
  metadata?: any;
}): Promise<boolean> {
  const { error } = await supabase
    .from('security_logs')
    .insert(eventData);

  if (error) {
    console.error('Error logging security event:', error);
    return false;
  }

  return true;
}
