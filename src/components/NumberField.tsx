import type { ChangeEvent } from 'react';

interface NumberFieldProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  suffix?: string;
  prefix?: string;
  helperText?: string;
  error?: string;
  onChange: (value: number) => void;
}

export default function NumberField({
  id,
  label,
  value,
  min,
  max,
  step = 1,
  suffix,
  prefix,
  helperText,
  error,
  onChange,
}: NumberFieldProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.valueAsNumber;
    onChange(Number.isNaN(nextValue) ? 0 : nextValue);
  };

  return (
    <div className="field">
      <div className="field-heading">
        <label htmlFor={id}>{label}</label>
        {helperText && <span className="helper-text">{helperText}</span>}
      </div>
      <div className={`input-shell ${error ? 'input-error' : ''}`}>
        {prefix && <span className="input-affix">{prefix}</span>}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        {suffix && <span className="input-affix">{suffix}</span>}
      </div>
      {error && <p className="error-text" id={`${id}-error`}>{error}</p>}
    </div>
  );
}