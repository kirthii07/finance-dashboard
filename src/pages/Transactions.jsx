import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import TransactionList from '../components/TransactionList';
import AddTransactionModal from '../components/AddTransactionModal';

export default function Transactions() {
  const { state } = useAppContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="animate-fade-in">
      <header className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold">Transactions</h2>
          <p className="text-muted">Manage and view your transaction history.</p>
        </div>
        {state.role === 'Admin' && (
          <button 
            className="btn btn-primary"
            onClick={() => setIsModalOpen(true)}
          >
            + Add Transaction
          </button>
        )}
      </header>
      
      
      <TransactionList />

      <AddTransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}
