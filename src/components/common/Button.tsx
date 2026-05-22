import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export function Button({
  className = '',
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  children,
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center transition-all focus:outline-none';
  
  const variants = {
    primary: 'bg-primary hover:bg-primary-dark text-white font-semibold shadow-sm rounded-lg',
    secondary: 'bg-gray-50 border border-border hover:bg-gray-100 text-text-secondary font-semibold rounded-lg',
    outline: 'border border-border bg-transparent hover:bg-gray-50 text-text-primary font-semibold rounded-lg',
    ghost: 'bg-transparent hover:bg-gray-100 text-text-secondary rounded-lg font-semibold',
    accent: 'bg-orange-100 hover:bg-orange-200 text-accent font-semibold rounded-lg',
    danger: 'bg-red-50 hover:bg-red-100 text-red-600 rounded-lg',
  };

  const sizes = {
    sm: 'text-sm px-4 py-2',
    md: 'text-sm px-6 py-2.5',
    lg: 'text-base py-4 font-bold rounded-xl shadow-lg shadow-primary/20',
  };

  const classes = `
    ${baseStyles}
    ${variants[variant]}
    ${sizes[size]}
    ${fullWidth ? 'w-full' : ''}
    ${className}
  `.trim();

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
