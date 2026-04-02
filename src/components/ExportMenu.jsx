import React from 'react';
import { DownloadCloud } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function ExportMenu() {
  const { state } = useAppContext();

  const exportCSV = () => {
    const headers = ['ID', 'Date', 'Amount', 'Type', 'Category', 'Description'];
    const rows = state.transactions.map(tx => [
      tx.id,
      tx.date,
      tx.amount,
      tx.type,
      tx.category,
      `"${tx.description}"` // encapsulate in quotes in case of commas
    ]);
    
    const csvContent = [
      headers.join(','),
      ...rows.map(e => e.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'transactions_export.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportJSON = () => {
    const dataStr = JSON.stringify(state.transactions, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'transactions_export.json');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col gap-2 mt-4 pt-4" style={{ borderTop: '1px solid var(--border-color)' }}>
      <label className="input-label flex items-center gap-2">
        <DownloadCloud size={16} />
        Export Data
      </label>
      <div className="flex gap-2">
        <button onClick={exportCSV} className="btn btn-secondary flex-1 text-xs">CSV</button>
        <button onClick={exportJSON} className="btn btn-secondary flex-1 text-xs">JSON</button>
      </div>
    </div>
  );
}
