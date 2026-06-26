import { useFieldArray, useFormContext } from 'react-hook-form';
import { Input, InputProps } from '@/components/common/input';
import { Button } from '@/components/common/button';
import { JSX } from "react";

interface DynamicInputProps {
  name: string;
  inputs: InputProps[];
  label: string;
  addButtonText?: string;
  removeButtonText?: string;
  required?: boolean;
  defaultValue?: unknown;
}

const DynamicInputs = ({
  name,
  inputs,
  addButtonText = '+',
  removeButtonText = '-',
  label,
  required = false,
}: DynamicInputProps): JSX.Element => {
  const {
    control,
    formState: { errors },
  } = useFormContext();
  const { fields, append, remove } = useFieldArray({
    control,
    name,
  });

  return inputs.length ? (
    <div className="flex flex-col justify-evenly gap-4 py-4 px-4 border-dashed border-black border-2">
      <p className="">
        {label}
        {required && <span title="required"> *</span>}
      </p>
      {fields.map((field, index) => (
        <div
          key={field.id + index}
          className="w-full flex flex-row gap-4 items-start"
        >
          {inputs.map((input: InputProps) => (
            <Input
              errormessage={(errors?.[name] as Record<number, Record<string, { message?: string }>>)?.[index]?.[input.name]?.message}
              {...input}
              key={`${field.id}${name}.${index}.${input.name}input`}
              name={`${name}.${index}.${input.name}`}
            />
          ))}
          <Button
            className="text-lg"
            variant="destructiveOutline"
            type="button"
            onClick={() => remove(index)}
            key={`${field.id}${name}.${index}.button`}
          >
            {removeButtonText}
          </Button>
        </div>
      ))}

      <div className="w-full flex justify-start items-center">
        <Button
          className="w-1/3 text-2xl"
          variant="outlineNeutral"
          type="button"
          onClick={() => append({})}
        >
          {addButtonText}
        </Button>
      </div>
      {errors[name] && (
        <p className="text-red-600 pt-1">{errors[name]?.message as string}</p>
      )}
    </div>
  ) : (
    <div></div>
  );
};

export default DynamicInputs;
