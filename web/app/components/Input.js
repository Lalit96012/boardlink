import { useId } from 'react';

export default function Input({ label, error, className = '', ...props }) {
  const id = useId();
  const errId = `${id}-error`;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">{label}</label>
      <input
        id={id}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? errId : undefined}
        className={`w-full rounded-md border bg-white px-3 py-2 text-base ${error ? 'border-red-700' : 'border-ink/30'}`}
        {...props}
      />
      {error && <p id={errId} className="mt-1 text-sm text-red-700">{error}</p>}
    </div>
  );
}
