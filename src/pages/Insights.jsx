import React, { useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { TrendingUp, AlertCircle, Award } from 'lucide-react';

export default function Insights() {
  const { state } = useAppContext();

  const insightsData = useMemo(() => {
    const expenses = state.transactions.filter(t => t.type === 'expense');
    const income = state.transactions.filter(t => t.type === 'income');
    
    // Total numbers
    const totalExp = expenses.reduce((sum, t) => sum + t.amount, 0);
    const totalInc = income.reduce((sum, t) => sum + t.amount, 0);

    // Highest Spending Category
    const categoryTotals = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {});
    
    let highestCat = { name: 'None', amount: 0 };
    Object.keys(categoryTotals).forEach(cat => {
      if (categoryTotals[cat] > highestCat.amount) {
        highestCat = { name: cat, amount: categoryTotals[cat] };
      }
    });

    // Formatting helper
    const fmt = val => `$${val.toLocaleString()}`;

    // Generate observations
    const observations = [];
    if (totalExp > totalInc) {
      observations.push({
        type: 'warning',
        text: `You spent ${fmt(totalExp - totalInc)} more than you earned.`
      });
    } else if (totalInc > 0 && totalExp / totalInc < 0.5) {
      observations.push({
        type: 'success',
        text: `Great job! You saved more than 50% of your income.`
      });
    }

    if (highestCat.amount > 0) {
       const percent = ((highestCat.amount / totalExp) * 100).toFixed(0);
       observations.push({
         type: 'neutral',
         text: `${highestCat.name} accounts for ${percent}% of all your expenses.`
       });
    }

    return { highestCat, observations, totalExp, totalInc };
  }, [state.transactions]);

  return (
    <div className="animate-fade-in">
      <header className="mb-8">
        <h2 className="text-2xl font-bold">Financial Insights</h2>
        <p className="text-muted">Understand your spending patterns.</p>
      </header>
      
      <div className="dashboard-grid">
        
        {/* Top Spending Category */}
        <div className="col-span-12 md:col-span-6 card flex flex-col gap-4">
          <div className="flex items-center gap-3 text-primary">
            <TrendingUp size={24} />
            <h3 className="text-lg font-semibold">Highest Spending Category</h3>
          </div>
          <div>
            <div className="text-3xl font-bold">{insightsData.highestCat.name}</div>
            <div className="text-muted mt-1 text-sm">Amounting to ${insightsData.highestCat.amount.toLocaleString()}</div>
          </div>
        </div>

        {/* Smart Observations */}
        <div className="col-span-12 md:col-span-6 card flex flex-col gap-4">
          <div className="flex items-center gap-3 text-warning">
            <Award size={24} />
            <h3 className="text-lg font-semibold">Smart Observations</h3>
          </div>
          <ul className="flex flex-col gap-3">
            {insightsData.observations.length > 0 ? insightsData.observations.map((obs, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <AlertCircle size={16} className={`mt-0.5 flex-shrink-0 ${obs.type === 'warning' ? 'text-danger' : obs.type === 'success' ? 'text-success' : 'text-primary'}`} />
                <span>{obs.text}</span>
              </li>
            )) : (
              <li className="text-muted">Not enough data to generate observations.</li>
            )}
          </ul>
        </div>
        
      </div>
    </div>
  );
}
