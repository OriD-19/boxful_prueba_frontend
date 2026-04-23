import type { TextareaHTMLAttributes } from 'react';

interface FormTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export default function FormTextarea({ label, error, id, className = '', ...props }: FormTextareaProps) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="ui-field-label">
        {label}
      </label>
      <textarea id={id} className={`ui-input min-h-28 resize-y ${className}`.trim()} {...props} />
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </div>
  );
}
