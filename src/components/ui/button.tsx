import * as React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline';
}

export function Button({ className, variant = 'default', ...props }: ButtonProps) {
  const baseClass = variant === 'outline'
    ? 'border border-slate-300 bg-white text-slate-900'
    : 'bg-slate-900 text-white';

  return <button className={[baseClass, className].filter(Boolean).join(' ')} {...props} />;
}
