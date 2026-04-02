import React, { useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import SummaryCard from '../components/SummaryCard';
import BalanceTrendChart from '../components/BalanceTrendChart';
import SpendingDonut from '../components/SpendingDonut';
import { Wallet, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';

export default function Dashboard() {
  const { state } = useAppContext();

  // Calculate stats
  const stats = useMemo(() => {
    let income = 0;
    let expenses = 0;

    state.transactions.forEach(tx => {
      if (tx.type === 'income') income += tx.amount;
      else expenses += tx.amount;
    });

    const balance = income - expenses;
    const savingsRate = income > 0 ? ((income - expenses) / income) * 100 : 0;

    return { income, expenses, balance, savingsRate };
  }, [state.transactions]);

  return (
    <div className="animate-fade-in">
      <header className="mb-8">
        <h2 className="text-2xl font-bold">Dashboard Overview</h2>
        <p className="text-muted">Welcome back! Here's your financial summary.</p>
      </header>
      
      <div className="dashboard-grid">
        {/* Summary Cards */}
        <div className="col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <SummaryCard title="Total Balance" amount={stats.balance} icon={Wallet} percentage={12.5} type="neutral" />
          <SummaryCard title="Total Income" amount={stats.income} icon={TrendingUp} percentage={8.2} type="income" />
          <SummaryCard title="Total Expenses" amount={stats.expenses} icon={TrendingDown} percentage={-2.4} type="expense" />
          <SummaryCard title="Savings Rate" amount={stats.savingsRate} icon={PiggyBank} percentage={5.1} type="neutral" />
        </div>

        {/* Charts */}
        <div className="col-span-12 lg:col-span-8 card">
          <h3 className="text-lg font-semibold mb-6">Balance Trend</h3>
          <BalanceTrendChart />
        </div>

        <div className="col-span-12 lg:col-span-4 card">
          <h3 className="text-lg font-semibold mb-6">Spending Breakdown</h3>
          <SpendingDonut />
        </div>
      </div>
    </div>
  );
}
