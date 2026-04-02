import React from 'react';
import { 
  LayoutDashboard, 
  ArrowRightLeft, 
  PieChart, 
  Moon, 
  Sun,
  ShieldAlert,
  ShieldCheck
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import ExportMenu from './ExportMenu';

export default function Sidebar({ currentPath, setCurrentPath }) {
  const { state, dispatch, ACTIONS } = useAppContext();

  const handleRoleToggle = (e) => {
    dispatch({ type: ACTIONS.SET_ROLE, payload: e.target.value });
  };

  const handleThemeToggle = () => {
    dispatch({ type: ACTIONS.TOGGLE_THEME });
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: ArrowRightLeft },
    { id: 'insights', label: 'Insights', icon: PieChart },
  ];

  return (
    <aside className="sidebar" style={{
      width: 'var(--sidebar-width)',
      height: '100vh',
      position: 'sticky',
      top: 0,
      borderRight: '1px solid var(--border-color)',
      backgroundColor: 'var(--bg-secondary)',
      padding: '1.5rem',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div className="flex items-center gap-2 mb-8">
        <div className="flex items-center justify-center p-2 rounded-lg" style={{ backgroundColor: 'var(--primary)', color: 'white' }}>
          <PieChart size={24} />
        </div>
        <h1 className="text-xl font-bold">FinDash</h1>
      </div>

      <nav className="flex flex-col gap-2 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPath === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentPath(item.id)}
              className="btn"
              style={{
                justifyContent: 'flex-start',
                width: '100%',
                padding: '0.75rem 1rem',
                backgroundColor: isActive ? 'var(--primary-subtle)' : 'transparent',
                color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
                border: 'none',
              }}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="flex flex-col gap-4 mt-auto pt-6" style={{ borderTop: '1px solid var(--border-color)' }}>
        
        {/* Role Switcher */}
        <div className="input-group">
          <label className="input-label flex items-center gap-2">
            {state.role === 'Admin' ? <ShieldAlert size={16} className="text-warning" /> : <ShieldCheck size={16} className="text-success" />}
            Current Role
          </label>
          <select 
            value={state.role} 
            onChange={handleRoleToggle}
            className="input"
          >
            <option value="Viewer">Viewer (Read-only)</option>
            <option value="Admin">Admin (Full Access)</option>
          </select>
        </div>

        {/* Theme Toggler */}
        <button 
          onClick={handleThemeToggle}
          className="btn btn-secondary"
          style={{ width: '100%', justifyContent: 'center' }}
        >
          {state.theme === 'dark' ? (
            <><Sun size={18} /> Light Mode</>
          ) : (
            <><Moon size={18} /> Dark Mode</>
          )}
        </button>

        <ExportMenu />
      </div>
    </aside>
  );
}
