'use client';

import React, { ReactElement, ReactNode, useEffect, useMemo } from 'react';
import {
  useForm,
  FormProvider,
  SubmitHandler,
  FieldValues,
} from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

import Loading from './loading';
import { cn } from '@/src/lib/utils';
import { Button, ButtonProps } from './button';
import { InputProps } from './input';

interface FormProps<T extends FieldValues> {
  onSubmit: SubmitHandler<T>;
  submitText?: string;
  cancelText?: string;
  onCancel?: () => void;
  triggerOnMount?: unknown;
  customSubmitButton?: ReactElement<ButtonProps> & { children?: Element[] };
  children: ReactNode;
  defaultValues?: FieldValues;
  className?: string;
  /**
   * When validation runs. Defaults to "onSubmit": nothing is flagged as invalid
   * until the user actually submits, so empty/untouched fields don't show errors
   * the moment the form opens. After the first submit we re-validate on change so
   * errors clear as the user fixes them.
   */
  mode?: "onSubmit" | "onBlur" | "onChange" | "onTouched" | "all";
}

interface ChildProps {
  name?: string;
  validation?: yup.AnySchema;
  inputs?: InputProps[];
  required?: boolean;
  children?: ReactNode;
  className?: string;
  disabled?: boolean;
}

function Form({
  onSubmit,
  submitText = 'تایید',
  cancelText = 'لغو',
  onCancel,
  triggerOnMount,
  children,
  customSubmitButton,
  defaultValues,
  className,
  mode = 'onSubmit',
}: FormProps<FieldValues>) {
  const validationSchema = useMemo(() => {
    return extractValidationSchemaFromFields(children);
  }, [children]);

  const schema = yup.object().shape(validationSchema);

  const methods = useForm<FieldValues>({
    resolver: yupResolver(schema),
    mode,
    // Once the user has submitted once, re-check as they type so errors clear.
    reValidateMode: 'onChange',
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
    trigger,
  } = methods;

  useEffect(() => {
    if (triggerOnMount) trigger();
  }, [trigger, triggerOnMount]);

  const defaultClassNames = 'space-y-4 bg-inherit';
  const classNames = cn(defaultClassNames, className);

  const hasCancelButton = Boolean(onCancel);
  const defaultSubmitButtonClassNames = hasCancelButton
    ? "h-8 w-28 text-sm font-medium"
    : "w-full text-lg font-medium";
  const submitButtonClassNames = cn(
    defaultSubmitButtonClassNames,
    customSubmitButton ? customSubmitButton.props.className : ""
  );
  const defaultSubmitButtonProps = {
    className: submitButtonClassNames,
    variant: "default" as const,
    type: "submit" as const,
    size: (hasCancelButton ? "default" : "icon") as ButtonProps["size"],
    // Keep the button clickable so submitting is what surfaces validation
    // errors (we no longer block on isValid, which would stay false until the
    // first submit in onSubmit mode). Only block while a submit is in flight.
    disabled: isSubmitting || customSubmitButton?.props.disabled,
    children: isSubmitting ? <Loading /> : customSubmitButton ?
      (customSubmitButton.props.children instanceof Array ? customSubmitButton.props.children.map((v) => React.cloneElement(v, { key: `fcb-${v.i}-${Math.random().toString()}` })) : customSubmitButton.props.children)
      : submitText
  };

  const submitButton = customSubmitButton ?
    React.cloneElement(customSubmitButton, { ...customSubmitButton.props, ...defaultSubmitButtonProps as ButtonProps })
    :
    (
      <Button
        {...defaultSubmitButtonProps as ButtonProps}
      />
    );

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className={classNames}>
        {children}
        {hasCancelButton ? (
          <div className="flex w-full justify-center gap-4">
            <Button
              type="button"
              variant="secondary"
              className="h-8 w-28 text-sm font-medium"
              onClick={onCancel}
            >
              {cancelText}
            </Button>
            {submitButton}
          </div>
        ) : (
          submitButton
        )}
      </form>
    </FormProvider>
  );
}

const extractValidationSchemaFromFields = (
  children: ReactNode
): Record<string, yup.AnySchema> => {
  const schema: Record<string, yup.AnySchema> = {};

  const traverse = (nodes: ReactNode) => {
    React.Children.forEach(nodes, (child) => {
      if (React.isValidElement(child)) {
        const props = child.props as ChildProps;

        if (props.name && props.validation) {
          schema[props.name] = props.validation;
        } else if (props.inputs) {
          const validationForDynamicFields = getDynamicInputsValidation(
            props.inputs,
            props.required ?? false
          );
          schema[props.name!] = validationForDynamicFields;
        }

        if (props.children) {
          traverse(props.children);
        }
      }
    });
  };

  traverse(children);
  return schema;
};

const getDynamicInputsValidation = (
  inputs: InputProps[],
  required: boolean
) => {
  const validationObjects: {
    [key: string]: yup.AnySchema;
  } = {};

  for (const input of inputs) {
    if (input?.validation) validationObjects[input.name] = input?.validation;
  }

  const validation = yup.array().of(yup.object(validationObjects));
  return required ? validation.min(1) : validation;
};

export default Form;
