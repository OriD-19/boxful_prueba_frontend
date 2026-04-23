import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface SubmitButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  loadingLabel?: ReactNode;
  children: ReactNode;
}

export default function SubmitButton({
  loading = false,
  loadingLabel = 'Submitting...',
  children,
  disabled,
  className = '',
  ...props
}: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={disabled || loading}
      className={`border px-4 py-2 rounded ${className}`.trim()}
      {...props}
    >
      {loading ? loadingLabel : children}
    </button>
  );
}
