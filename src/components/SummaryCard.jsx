import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function SummaryCard({ title, amount, type, percentage, icon: Icon }) {
  // type is 'neutral', 'income', 'expense'
  
  const isPositive = percentage >= 0;
  
  const formatAmount = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="card animate-fade-in flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="text-secondary font-medium text-sm">{title}</h3>
        {Icon && <div className="text-muted"><Icon size={20} /></div>}
      </div>
      
      <div className="flex items-end justify-between">
        <div className="text-2xl font-bold text-primary-text">
          {type === 'expense' && amount > 0 ? '-' : ''}{formatAmount(amount)}
        </div>
        
        {percentage !== undefined && (
          <div className={`flex items-center text-sm font-medium ${isPositive ? 'text-success' : 'text-danger'}`}>
            {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
            {Math.abs(percentage)}%
          </div>
        )}
      </div>
    </div>
  );
}
