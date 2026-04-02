import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { useAppContext } from '../context/AppContext';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#64748b'];

export default function SpendingDonut() {
  const { state } = useAppContext();

  const chartData = useMemo(() => {
    const expenses = state.transactions.filter(t => t.type === 'expense');
    
    const categoryTotals = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {});

    return Object.entries(categoryTotals)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value); // Sort by largest first
  }, [state.transactions]);

  if (chartData.length === 0) {
    return <div className="text-muted text-center py-10">No expenses recorded</div>;
  }

  const isDark = state.theme === 'dark';
  const tooltipBg = isDark ? '#1e293b' : '#ffffff';
  const gridColor = isDark ? '#334155' : '#e2e8f0';

  const renderCustomLegend = (props) => {
    const { payload } = props;
    return (
      <ul className="flex flex-col gap-2 mt-4 max-h-32 overflow-y-auto pr-2 custom-scrollbar" style={{ fontSize: '12px' }}>
        {payload.map((entry, index) => (
          <li key={`item-${index}`} className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: entry.color, display: 'inline-block' }}></span>
              <span className="text-secondary">{entry.value}</span>
            </div>
            <span className="font-medium">${entry.payload.value}</span>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="45%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
            animationDuration={1000}
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="transparent" />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value) => [`$${value}`, 'Amount']}
            contentStyle={{ backgroundColor: tooltipBg, borderColor: gridColor, borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-md)' }}
            itemStyle={{ color: 'var(--text-primary)' }}
          />
          <Legend content={renderCustomLegend} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
