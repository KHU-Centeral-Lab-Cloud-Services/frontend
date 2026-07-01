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
  triggerOnMount?: unknown;
  customSubmitButton?: ReactElement<ButtonProps> & { children?: Element[] };
  children: ReactNode;
  defaultValues?: FieldValues;
  className?: string;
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
  triggerOnMount,
  children,
  customSubmitButton,
  defaultValues,
  className,
}: FormProps<FieldValues>) {
  const validationSchema = useMemo(() => {
    return extractValidationSchemaFromFields(children);
  }, [children]);

  const schema = yup.object().shape(validationSchema);

  const methods = useForm<FieldValues>({
    resolver: yupResolver(schema),
    mode: 'all',
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isValid, isSubmitting },
    trigger,
  } = methods;

  useEffect(() => {
    if (triggerOnMount) trigger();
  }, [trigger, triggerOnMount]);

  const defaultClassNames = 'space-y-4 bg-inherit';
  const classNames = cn(defaultClassNames, className);

  const defaultSubmitButtonClassNames = "w-full text-lg font-medium";
  const submitButtonClassNames = cn(defaultSubmitButtonClassNames, customSubmitButton ? customSubmitButton.props.className : "");
  const defaultSubmitButtonProps = {
    className: submitButtonClassNames,
    variant: "default",
    type: "submit",
    size: "icon",
    disabled: !isValid || isSubmitting || customSubmitButton?.props.disabled,
    children: isSubmitting ? <Loading /> : customSubmitButton ?
      (customSubmitButton.props.children instanceof Array ? customSubmitButton.props.children.map((v) => React.cloneElement(v, { key: `fcb-${v.i}-${Math.random().toString()}` })) : customSubmitButton.props.children)
      : submitText
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className={classNames}>
        {children}
        {customSubmitButton ?
          React.cloneElement(customSubmitButton, { ...customSubmitButton.props, ...defaultSubmitButtonProps as ButtonProps })
          :
          (
            <Button
              {...defaultSubmitButtonProps as ButtonProps}
            />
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
  console.log('schema ', schema);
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
