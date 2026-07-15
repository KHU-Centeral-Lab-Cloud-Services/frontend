'use client';

import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { cn } from '@/src/lib/utils';
import RichTextEditor, { RichTextEditorProps } from './inputs/richtext';
import { FileInput, FileInputProps } from './inputs/file';
import DatePickerInput, { DatePickerInputProps } from './inputs/date';
import { AnySchema } from 'yup';
import { Icon } from './icon';
import Image, { StaticImageData } from 'next/image';

export interface InputPropsBase {
  name: string;
  label: string;
  icon?: string;
  iconSrc?: StaticImageData | string;
  iconElement?: React.ReactNode;
  validation?: AnySchema;
  errormessage?: string;
  noErrorMessage?: boolean;
  disabled?: boolean;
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
  options: { label: string; value: string | number | readonly string[] | undefined }[];
}

export const Input: React.FC<InputProps> = (props: InputProps) => {
  const {
    type,
    name,
    className,
    label,
    icon,
    iconSrc,
    iconElement,
    noErrorMessage,
    errormessage,
    disabled = false,
    ...rest
  } = props;
  const [computedType, setComputedType] = useState(type);
  const [computedIcon, setComputedIcon] = useState(icon);

  const {
    register,
    formState: { errors },
  } = useFormContext(); // Get form context

  const backgroundColorToUse = "bg-inherit";

  const defaultClassNames =
    'bg-inherit w-full px-3 pt-3.5 pb-2 border border-foreground rounded-[.85rem] focus:outline-none focus:ring-2 focus:ring-secondary text-right text-sm';
  const classNames = `${disabled ? "cursor-not-allowed" : ""} ${cn(backgroundColorToUse, defaultClassNames, className)}`;

  const computedProps = {
    className: classNames, readOnly: disabled, ...rest
  }

  let inputJSX;
  switch (computedType) {
    case 'datepicker': {
      inputJSX = (
        <DatePickerInput
          {...(computedProps as DatePickerInputProps)}
        />
      );
      break;
    }
    case 'file': {
      inputJSX = (
        <FileInput {...(computedProps as FileInputProps)} />
      );
      break;
    }
    case 'richtext': {
      inputJSX = (
        <RichTextEditor
          {...(computedProps as RichTextEditorProps)}
        />
      );
      break;
    }
    case 'select': {
      const selectProps = { name, icon, label, ...computedProps } as SelectInputProps;

      const options = selectProps.options;
      inputJSX = (
        <select {...selectProps} {...register(name)} >
          {options?.map((option, index) => (
            <option key={option.label + index} value={option.value}>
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
          {...(computedProps as DefaultInputProps)}
          {...register(name)}
          type={computedType}
        />
      );
  }

  const handleOnIconMouseDownHandler = () => {
    if (type === "password" && icon) {
      setComputedIcon("show");
      setComputedType("text");
    }
  }

  const handleOnIconMouseUpHandler = () => {
    setComputedIcon(icon);
    setComputedType(type);
  }

  const shouldShowErrorMessage = !disabled && !noErrorMessage;

  return (
    <div className={`${backgroundColorToUse} w-full ${shouldShowErrorMessage ? "mb-3" : ""}`}>
      <div className={`${backgroundColorToUse} w-full min-h-fit relative`}>
        <label
          className={`${backgroundColorToUse} px-1.5 absolute right-4 -translate-y-1/3 block mb-1 text-xs text-gray-400`}

        >
          {label}
        </label>

        {inputJSX}

        {
          iconElement ? (
            <span
              className={`${backgroundColorToUse} absolute left-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center pointer-events-none`}
            >
              {iconElement}
            </span>
          ) : iconSrc ? (
            <Image
              src={iconSrc}
              alt=""
              className={`${backgroundColorToUse} absolute left-3 top-1/2 -translate-y-1/2 w-6 h-6 pointer-events-none`}
            />
          ) : (
            computedIcon && <Icon
              className={`${backgroundColorToUse} px-0.5 absolute left-2 top-0 translate-y-1/3 text-xl`}
              onMouseDown={handleOnIconMouseDownHandler}
              onMouseUp={handleOnIconMouseUpHandler}
            >
              {computedIcon}
            </Icon>
          )
        }
      </div>

      {(shouldShowErrorMessage) && (
        <div className="absolute text-destructive pt-1.5 text-sm font-normal">
          {errormessage ||
            (errors[name] instanceof Array && errors[name][0].message) ||
            (errors[name] && <p>{errors[name].message as string}</p>)}
        </div>
      )}
    </div>
  );
};
