import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { CATEGORIES } from '../data/mockData';

export default function AddTransactionModal({ isOpen, onClose }) {
  const { dispatch, ACTIONS } = useAppContext();
  
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    category: CATEGORIES[0],
    type: 'expense'
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.description || !formData.amount || !formData.date) return;

    const newTransaction = {
      id: Date.now().toString(),
      description: formData.description,
      amount: parseFloat(formData.amount),
      date: formData.date,
      category: formData.category,
      type: formData.type
    };

    dispatch({ type: ACTIONS.ADD_TRANSACTION, payload: newTransaction });
    
    // Reset form and close
    setFormData({
      description: '',
      amount: '',
      date: new Date().toISOString().split('T')[0],
      category: CATEGORIES[0],
      type: 'expense'
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in" style={{ backgroundColor: 'rgba(0,0,0,0.5)', position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}>
      <div className="card w-full max-w-md shadow-glass relative bg-bg-secondary">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 btn-icon"
        >
          <X size={20} />
        </button>
        
        <h2 className="text-xl font-bold mb-6">Add Transaction</h2>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="input-group">
            <label className="input-label">Type</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="type" 
                  value="expense"
                  checked={formData.type === 'expense'}
                  onChange={handleChange}
                />
                Expense
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-success">
                <input 
                  type="radio" 
                  name="type" 
                  value="income"
                  checked={formData.type === 'income'}
                  onChange={handleChange}
                />
                Income
              </label>
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">Description</label>
            <input 
              type="text" 
              name="description" 
              value={formData.description} 
              onChange={handleChange}
              className="input"
              placeholder="e.g. Weekly Groceries"
              required
            />
          </div>

          <div className="flex gap-4">
            <div className="input-group flex-1">
              <label className="input-label">Amount</label>
              <input 
                type="number" 
                name="amount" 
                step="0.01"
                min="0.01"
                value={formData.amount} 
                onChange={handleChange}
                className="input"
                placeholder="0.00"
                required
              />
            </div>
            
            <div className="input-group flex-1">
              <label className="input-label">Date</label>
              <input 
                type="date" 
                name="date" 
                value={formData.date} 
                onChange={handleChange}
                className="input"
                required
              />
            </div>
          </div>

          <div className="input-group mb-4">
            <label className="input-label">Category</label>
            <select 
              name="category" 
              value={formData.category} 
              onChange={handleChange}
              className="input"
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          
          <div className="flex justify-end gap-4 mt-2">
            <button type="button" onClick={onClose} className="btn btn-secondary fade-in">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Transaction
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
