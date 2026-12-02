import { useId } from 'react';
type P = { label: string; error?: string; hint?: string; children: (a: { id: string; 'aria-invalid'?: boolean; 'aria-describedby'?: string }) => React.ReactNode };
export function Field({ label, error, hint, children }: P) {
  const id = useId();
  return (
    <div>
      <label className="label" htmlFor={id}>{label}</label>
      {children({ id, 'aria-invalid': error ? true : undefined, 'aria-describedby': error || hint ? id + 'd' : undefined })}
      {error ? <p className="err" id={id + 'd'}>{error}</p> : hint ? <p className="mt-1.5 text-sm text-cocoa" id={id + 'd'}>{hint}</p> : null}
    </div>
  );
}
