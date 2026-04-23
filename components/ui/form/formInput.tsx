import type { InputHTMLAttributes } from 'react';

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export default function FormInput({ label, error, id, className = '', ...props }: FormInputProps) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <input
        id={id}
        className={`border p-2 w-full rounded ${className}`.trim()}
        {...props}
      />
      {error ? <p className="text-red-600 text-sm">{error}</p> : null}
    </div>
  );
}
