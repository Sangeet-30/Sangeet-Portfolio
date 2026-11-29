import { Link } from 'react-router-dom';

const variants = {
  primary:
    'bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] text-white shadow-sm hover:opacity-95 active:scale-[0.99]',
  secondary:
    'bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)]',
  ghost:
    'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]',
};

const sizes = {
  sm: 'px-3.5 py-2 text-xs font-medium rounded-lg gap-1.5',
  md: 'px-5 py-2.5 text-sm font-medium rounded-xl gap-2',
  lg: 'px-6 py-3 text-sm font-semibold rounded-xl gap-2.5',
};

export default function Button({
  children,
  to,
  href,
  download,
  target,
  rel,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) {
  const classes = `inline-flex items-center justify-center transition-all duration-200 cursor-pointer select-none ${variants[variant]} ${sizes[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={target}
        rel={target === '_blank' ? rel || 'noopener noreferrer' : rel}
        className={classes}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
