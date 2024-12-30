'use client';

import React from 'react';
import { useFormContext } from 'react-hook-form';
import { cn } from '@/lib/utils';
import RichTextEditor, { RichTextEditorProps } from './inputs/richtext';
import { FileInput, FileInputProps } from './inputs/file';
import DatePickerInput, { DatePickerInputProps } from './inputs/date';
import { AnySchema } from 'yup';

export interface InputPropsBase {
  name: string;
  label?: string;
  validation?: AnySchema;
  errormessage?: string;
  noErrorMessage?: boolean;
  onChange?: (...props: unknown[]) => void;
}

export type InputProps =
  | ({ type: 'select' } & SelectInputProps)
  | ({ type: 'datepicker' } & DatePickerInputProps)
  | ({ type: 'file' } & FileInputProps)
  | ({ type: 'richtext' } & RichTextEditorProps)
  | DefaultInputProps;

interface DefaultInputProps
  extends InputPropsBase,
  Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'name'> { }

interface SelectInputProps
  extends InputPropsBase,
  Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange' | 'name'> {
  name: string;
  options: { label: string; value: string }[];
}

export const Input: React.FC<InputProps> = (props: InputProps) => {
  const {
    type,
    name,
    className,
    label,
    noErrorMessage,
    errormessage,
    ...rest
  } = props;
  const {
    register,
    formState: { errors },
  } = useFormContext(); // Get form context

  const defaultClassNames =
    'w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary text-right';
  const classNames = cn(defaultClassNames, className);

  let inputJSX;
  switch (type) {
    case 'datepicker': {
      inputJSX = (
        <DatePickerInput
          className={classNames}
          {...(props as DatePickerInputProps)}
        />
      );
      break;
    }
    case 'file': {
      inputJSX = (
        <FileInput className={classNames} {...(props as FileInputProps)} />
      );
      break;
    }
    case 'richtext': {
      inputJSX = (
        <RichTextEditor
          className={classNames}
          {...(props as RichTextEditorProps)}
        />
      );
      break;
    }
    case 'select': {
      const selectProps = rest as SelectInputProps;

      const options = selectProps.options;
      inputJSX = (
        <select {...register(name)} className={classNames} {...selectProps}>
          {options?.map((option, index) => (
            <option key={option.value + index} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      );

      break;
    }

    default:
      inputJSX = (
        <input
          className={classNames}
          {...register(name)}
          {...(props as DefaultInputProps)}
        />
      );
  }

  return (
    <div className="w-full">
      {label && <label className="block mb-1">{label}</label>}

      {inputJSX}

      {!noErrorMessage && (
        <div className="text-red-600 pt-1">
          {errormessage ||
            (errors[name] instanceof Array && errors[name][0].message) ||
            (errors[name] && <p>{errors[name].message as string}</p>)}
        </div>
      )}
    </div>
  );
};
