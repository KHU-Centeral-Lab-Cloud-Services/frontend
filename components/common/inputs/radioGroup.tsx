'use client';

import React from 'react';
import { useFormContext } from 'react-hook-form';
import { AnySchema } from 'yup';
import { cn } from '@/src/lib/utils';

export interface RadioOption {
  label: string;
  value: string;
}

export interface RadioGroupProps {
  name: string;
  options: RadioOption[];
  /** Picked up by <Form> to build the yup schema for this field. */
  validation?: AnySchema;
  className?: string;
  disabled?: boolean;
  noErrorMessage?: boolean;
  /**
   * Fired (in addition to react-hook-form) when the selection changes, so the
   * parent can react to it — e.g. show the faculty/student id field on sign-up.
   */
  onValueChange?: (value: string) => void;
}

/**
 * Inline single-choice radio group that plugs into the shared <Form>.
 * Registers under `name` via react-hook-form (so it counts toward the form's
 * validity), and optionally mirrors the value to the parent via onValueChange.
 */
export const RadioGroup: React.FC<RadioGroupProps> = ({
  name,
  options,
  className,
  disabled = false,
  noErrorMessage = false,
  onValueChange,
}) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const reg = register(name);
  const hasError = !disabled && !noErrorMessage && Boolean(errors[name]);

  return (
    <div className={cn('w-full', className)}>
      <div className="flex flex-row-reverse flex-wrap items-center justify-start gap-x-6 gap-y-2">
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              'flex flex-row items-center gap-2 text-sm select-none',
              disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'
            )}
          >
            <span>{option.label}</span>
            <input
              type="radio"
              value={option.value}
              disabled={disabled}
              className="h-4 w-4 accent-primary"
              {...reg}
              onChange={(e) => {
                reg.onChange(e);
                onValueChange?.(e.target.value);
              }}
            />
          </label>
        ))}
      </div>

      {hasError && (
        <div className="text-destructive pt-1.5 text-sm font-normal">
          <p>{errors[name]?.message as string}</p>
        </div>
      )}
    </div>
  );
};

export default RadioGroup;
