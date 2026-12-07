import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, id, className = '', ...props }: InputProps) {
  return (
    <div className="sc-input-group">
      {label && (
        <label htmlFor={id} className="sc-label">
          {label}
        </label>
      )}
      <input id={id} className={`sc-input ${className}`.trim()} {...props} />
    </div>
  );
}
