import React, { useMemo } from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { useAppContext } from '../context/AppContext';

export default function BalanceTrendChart() {
  const { state } = useAppContext();

  // Process data for the chart: aggegrate by month
  const chartData = useMemo(() => {
    const monthlyData = {};

    // Sort transactions by date ascending
    const sortedTx = [...state.transactions].sort((a, b) => new Date(a.date) - new Date(b.date));

    // Assume a starting balance
    let currentBalance = 10000;

    sortedTx.forEach(tx => {
      const date = new Date(tx.date);
      const monthYear = date.toLocaleString('default', { month: 'short', year: '2-digit' });
      
      if (!monthlyData[monthYear]) {
        monthlyData[monthYear] = { name: monthYear, balance: currentBalance, income: 0, expense: 0 };
      }

      if (tx.type === 'income') {
        currentBalance += tx.amount;
        monthlyData[monthYear].income += tx.amount;
      } else {
        currentBalance -= tx.amount;
        monthlyData[monthYear].expense += tx.amount;
      }
      
      monthlyData[monthYear].balance = currentBalance;
    });

    return Object.values(monthlyData);
  }, [state.transactions]);

  if (chartData.length === 0) {
    return <div className="text-muted text-center py-10">No data available</div>;
  }

  // Theme colors based on current theme class
  const isDark = state.theme === 'dark';
  const textColor = isDark ? '#94a3b8' : '#64748b';
  const gridColor = isDark ? '#334155' : '#e2e8f0';
  const tooltipBg = isDark ? '#1e293b' : '#ffffff';

  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={chartData}
          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
        >
          <defs>
            <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: textColor, fontSize: 12 }} 
            dy={10}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: textColor, fontSize: 12 }}
            tickFormatter={(val) => `$${val/1000}k`}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: tooltipBg, borderColor: gridColor, borderRadius: '8px' }}
            formatter={(value) => [`$${value}`, 'Balance']}
          />
          <Area 
            type="monotone" 
            dataKey="balance" 
            stroke="var(--primary)" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorBalance)" 
            animationDuration={1500}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
