import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../providers/ThemeProvider';

const modeMeta = {
  system: {
    title: 'System theme',
    Icon: Monitor,
    iconClass: 'text-[var(--accent-primary)]',
  },
  dark: {
    title: 'Dark theme',
    Icon: Moon,
    iconClass: 'text-[var(--accent-primary)]',
  },
  light: {
    title: 'Light theme',
    Icon: Sun,
    iconClass: 'text-amber-500',
  },
};

export default function ThemeSwitcher() {
  const { theme, themeMode, toggleTheme } = useTheme();
  const current = modeMeta[themeMode] || modeMeta.system;
  const IconComponent = current.Icon;

  const nextLabel =
    themeMode === 'system'
      ? theme === 'dark'
        ? 'light'
        : 'dark'
      : themeMode === 'light' && theme !== 'light'
        ? 'dark'
        : themeMode === 'dark' && theme !== 'dark'
          ? 'light'
          : 'system';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Theme: ${current.title} (${theme}). Click to switch to ${nextLabel} theme`}
      title={`${current.title} (${theme}) — Click to switch`}
      className="inline-flex items-center justify-center p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer"
    >
      <IconComponent className={`w-4 h-4 ${current.iconClass}`} aria-hidden="true" />
    </button>
  );
}
