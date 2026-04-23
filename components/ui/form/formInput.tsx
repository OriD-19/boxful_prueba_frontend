import type { InputHTMLAttributes } from 'react';

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export default function FormInput({ label, error, id, className = '', ...props }: FormInputProps) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="ui-field-label">
        {label}
      </label>
      <input id={id} className={`ui-input ${className}`.trim()} {...props} />
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </div>
  );
}
