import React, { forwardRef } from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', label, error, helperText, id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <div className="flex flex-col w-full">
        {label && (
          <label htmlFor={inputId} className="mb-1.5 text-xs font-semibold text-text-secondary uppercase tracking-wider">
            {label}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          className={`
            w-full rounded-lg border border-border bg-white p-2.5 text-sm text-text-primary 
            placeholder:text-text-muted transition-colors
            focus:border-primary focus:outline-none
            disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-text-muted
            ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}
            ${className}
          `}
          {...props}
        />
        {error && <span className="mt-1 text-xs text-red-500">{error}</span>}
        {helperText && !error && (
          <span className="mt-1 text-xs text-text-secondary">{helperText}</span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
