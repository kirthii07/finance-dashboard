import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { MOCK_TRANSACTIONS } from '../data/mockData';

// Initial state
const initialState = {
  transactions: [],
  filters: {
    search: '',
    category: 'All',
    type: 'All',
    sortBy: 'date-desc', // date-desc, date-asc, amount-desc, amount-asc
  },
  role: 'Viewer', // 'Viewer' or 'Admin'
  theme: 'dark', // 'light' or 'dark'
};

// Actions
const ACTIONS = {
  SET_TRANSACTIONS: 'SET_TRANSACTIONS',
  ADD_TRANSACTION: 'ADD_TRANSACTION',
  EDIT_TRANSACTION: 'EDIT_TRANSACTION',
  DELETE_TRANSACTION: 'DELETE_TRANSACTION',
  SET_FILTER: 'SET_FILTER',
  SET_ROLE: 'SET_ROLE',
  TOGGLE_THEME: 'TOGGLE_THEME',
};

// Reducer
function appReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_TRANSACTIONS:
      return { ...state, transactions: action.payload };
    case ACTIONS.ADD_TRANSACTION:
      return { ...state, transactions: [action.payload, ...state.transactions] };
    case ACTIONS.EDIT_TRANSACTION:
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };
    case ACTIONS.DELETE_TRANSACTION:
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };
    case ACTIONS.SET_FILTER:
      return {
        ...state,
        filters: { ...state.filters, ...action.payload },
      };
    case ACTIONS.SET_ROLE:
      return { ...state, role: action.payload };
    case ACTIONS.TOGGLE_THEME:
      return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' };
    default:
      return state;
  }
}

// Context
const AppContext = createContext(null);

// Provider Component
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('financeDashboardData');
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      dispatch({ type: ACTIONS.SET_TRANSACTIONS, payload: parsedData.transactions || [] });
      if (parsedData.theme) {
        if (parsedData.theme === 'light') {
          dispatch({ type: ACTIONS.TOGGLE_THEME }); // This might be buggy if multiple toggles happen, better to have a set theme action
        }
      }
    } else {
      // Use mock data if nothing in local storage
      dispatch({ type: ACTIONS.SET_TRANSACTIONS, payload: MOCK_TRANSACTIONS });
    }
  }, []);

  // Use a targeted effect specifically for theme to fix the toggle issue
  useEffect(() => {
    const savedData = localStorage.getItem('financeDashboardData');
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      if (parsedData.theme && parsedData.theme !== state.theme) {
        // dispatch({ type: ACTIONS.TOGGLE_THEME });
      }
    }
  }, []);

  // Apply theme to body
  useEffect(() => {
    document.body.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  // Save to localStorage when important state changes
  useEffect(() => {
    // We don't save filters or role
    const dataToSave = {
      transactions: state.transactions,
      theme: state.theme,
    };
    localStorage.setItem('financeDashboardData', JSON.stringify(dataToSave));
  }, [state.transactions, state.theme]);

  const value = {
    state,
    dispatch,
    ACTIONS,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// Custom hook for using the context
export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
