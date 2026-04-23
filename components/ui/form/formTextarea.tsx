import type { TextareaHTMLAttributes } from 'react';

interface FormTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export default function FormTextarea({ label, error, id, className = '', ...props }: FormTextareaProps) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <textarea id={id} className={`border p-2 w-full rounded ${className}`.trim()} {...props} />
      {error ? <p className="text-red-600 text-sm">{error}</p> : null}
    </div>
  );
}
