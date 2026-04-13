import { useState } from 'react';
import { NavLink } from 'react-router';
import { Wallet, Settings, Check, X } from 'lucide-react';
import { useGemini } from '../../hooks/useGemini';

const links = [
  { to: '/', label: 'Przegląd' },
  { to: '/rachunki', label: 'Rachunki' },
  { to: '/kalendarz', label: 'Kalendarz' },
];

export function Nav() {
  const { hasApiKey, setApiKey } = useGemini();
  const [showSettings, setShowSettings] = useState(false);
  const [keyInput, setKeyInput] = useState('');

  function handleSaveKey() {
    setApiKey(keyInput);
    setShowSettings(false);
    setKeyInput('');
  }

  return (
    <nav className="relative flex items-center gap-8 px-8 py-4 bg-bg-card dark:bg-bg-dark-card border-b border-primary/5">
      <div className="flex items-center gap-2 mr-4">
        <Wallet className="w-6 h-6 text-primary" />
        <span className="text-lg font-bold text-text dark:text-white">Budget</span>
      </div>
      <div className="flex gap-6 flex-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) =>
              `relative pb-1 text-sm font-medium transition-colors ${
                isActive
                  ? 'text-primary after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:rounded-full'
                  : 'text-text-muted hover:text-text dark:hover:text-white'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>
      <button
        onClick={() => setShowSettings(!showSettings)}
        className={`p-2 rounded-[8px] transition-colors cursor-pointer ${
          hasApiKey ? 'text-primary hover:bg-primary-light dark:hover:bg-primary/20' : 'text-text-muted hover:text-text'
        }`}
        title={hasApiKey ? 'Klucz API skonfigurowany' : 'Skonfiguruj klucz API Gemini'}
      >
        <Settings className="w-5 h-5" />
      </button>

      {showSettings && (
        <div className="absolute top-full right-8 mt-2 bg-bg-card dark:bg-bg-dark-card rounded-[12px] shadow-card-hover p-4 z-50 w-80">
          <p className="text-xs font-semibold text-text dark:text-white mb-2">
            Klucz API Google Gemini
          </p>
          <p className="text-[11px] text-text-muted mb-3">
            Klucz jest przechowywany wyłącznie lokalnie w przeglądarce.
          </p>
          <div className="flex gap-2">
            <input
              type="password"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder={hasApiKey ? '••••••••' : 'Wklej klucz API...'}
              className="flex-1 bg-bg dark:bg-bg-dark rounded-[8px] px-3 py-2 text-sm text-text dark:text-white outline-none focus:ring-2 focus:ring-primary/20"
            />
            <button
              onClick={handleSaveKey}
              className="p-2 rounded-[8px] bg-primary text-white hover:opacity-90 cursor-pointer"
            >
              <Check className="w-4 h-4" />
            </button>
            <button
              onClick={() => setShowSettings(false)}
              className="p-2 rounded-[8px] text-text-muted hover:text-text cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          {hasApiKey && (
            <button
              onClick={() => { setApiKey(''); setShowSettings(false); }}
              className="text-[11px] text-accent mt-2 hover:underline cursor-pointer"
            >
              Usuń klucz
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
