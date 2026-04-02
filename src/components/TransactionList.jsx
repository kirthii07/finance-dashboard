import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { Search, Filter, ArrowUpDown, Edit2, Trash2 } from 'lucide-react';

export default function TransactionList() {
  const { state, dispatch, ACTIONS } = useAppContext();
  
  // Local state for searching and filtering
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('date-desc'); // date-desc, date-asc, amount-desc, amount-asc

  // Memoize filtered and sorted transactions
  const processedTransactions = useMemo(() => {
    let result = [...state.transactions];

    // Filter by search term
    if (searchTerm) {
      result = result.filter(tx => 
        tx.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tx.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (categoryFilter !== 'All') {
      result = result.filter(tx => tx.category === categoryFilter);
    }

    // Filter by type
    if (typeFilter !== 'All') {
      result = result.filter(tx => tx.type === typeFilter);
    }

    // Sort
    result.sort((a, b) => {
      switch (sortOrder) {
        case 'date-desc':
          return new Date(b.date) - new Date(a.date);
        case 'date-asc':
          return new Date(a.date) - new Date(b.date);
        case 'amount-desc':
          return b.amount - a.amount;
        case 'amount-asc':
          return a.amount - b.amount;
        default:
          return 0;
      }
    });

    return result;
  }, [state.transactions, searchTerm, categoryFilter, typeFilter, sortOrder]);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      dispatch({ type: ACTIONS.DELETE_TRANSACTION, payload: id });
    }
  };

  const formatAmount = (amount, type) => {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
    return type === 'expense' ? `-${formatted}` : `+${formatted}`;
  };

  const categories = ['All', ...new Set(state.transactions.map(t => t.category))].sort();

  return (
    <div className="flex flex-col gap-6">
      {/* Controls Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted" size={18} />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input"
            style={{ paddingLeft: '2.5rem' }}
          />
        </div>
        
        <div className="flex w-full md:w-auto gap-4">
          <select 
            value={categoryFilter} 
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="input"
          >
             {categories.map(cat => (
               <option key={cat} value={cat}>{cat} Category</option>
             ))}
          </select>
          
          <select 
            value={typeFilter} 
            onChange={(e) => setTypeFilter(e.target.value)}
            className="input"
          >
            <option value="All">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <select 
            value={sortOrder} 
            onChange={(e) => setSortOrder(e.target.value)}
            className="input"
          >
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="amount-desc">Highest Amount</option>
            <option value="amount-asc">Lowest Amount</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="card table-container" style={{ padding: 0, overflow: 'hidden' }}>
        <table>
          <thead style={{ backgroundColor: 'var(--bg-tertiary)' }}>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th className="text-right">Amount</th>
              {state.role === 'Admin' && <th className="text-right">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {processedTransactions.length > 0 ? (
              processedTransactions.map((tx) => (
                <tr key={tx.id}>
                  <td>{new Date(tx.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</td>
                  <td className="font-medium text-primary-text">{tx.description}</td>
                  <td>
                    <span className="badge badge-outline">{tx.category}</span>
                  </td>
                  <td className={`text-right font-semibold ${tx.type === 'income' ? 'text-success' : 'text-primary-text'}`}>
                    {formatAmount(tx.amount, tx.type)}
                  </td>
                  {state.role === 'Admin' && (
                    <td className="text-right">
                      <div className="flex justify-end gap-2">
                        {/* Note: Edit functionality left as exercise / simple alert for now */}
                        <button onClick={() => alert('Edit modal would open here')} className="btn-icon">
                          <Edit2 size={16} />
                        </button>
                        <button onClick={() => handleDelete(tx.id)} className="btn-icon text-danger">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={state.role === 'Admin' ? 5 : 4} className="text-center py-10 text-muted">
                  No transactions found matching your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
