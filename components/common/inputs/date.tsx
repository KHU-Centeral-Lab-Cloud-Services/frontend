import DatePicker, {
  CalendarProps,
  DateObject,
  DatePickerProps,
} from 'react-multi-date-picker';
import persian from 'react-date-object/calendars/persian';
import persian_en from 'react-date-object/locales/persian_en';
import moment from 'jalali-moment';
import { useFormContext } from 'react-hook-form';
import { cn } from '@/lib/utils';
import { InputPropsBase } from '../input';

export interface DatePickerInputProps
  extends InputPropsBase,
    Omit<CalendarProps, 'onChange'>,
    Omit<DatePickerProps, 'onChange' | 'name'> {
  defaultValue: Date;
}

export default function DatePickerInput({
  name,
  calendar = persian,
  locale = persian_en,
  className,
  onChange,
  ...rest
}: DatePickerInputProps) {
  const { trigger, setValue, watch } = useFormContext();
  const value = watch(name);

  let defaultClassNames = 'relative';

  let classNames = cn(defaultClassNames, className);

  const handleDateChange = (date: DateObject) => {
    console.log('dates: ', date.format('YYYY-MM-DD'));
    let formattedDates = date
      .format('YYYY-MM-DD')
      .replace(
        /[۰-۹]/g,
        (d) => '0123456789'[d.charCodeAt(0) - '۰'.charCodeAt(0)]
      );
    if (calendar == persian && locale == persian_en) {
      console.log('dadadashsamamimim');
      formattedDates = moment
        .from(formattedDates, 'fa', 'YYYY-M-D')
        .format('YYYY/M/D');
    }
    console.log('formatted date in datepicker input ', formattedDates);

    setValue(name, formattedDates); // Update form value with formatted dates
    trigger(name);

    if (onChange && onChange instanceof Function) onChange(formattedDates);
  };

  return (
    <DatePicker
      {...rest}
      inputClass={classNames}
      onChange={handleDateChange}
      calendar={calendar}
      locale={locale}
      containerStyle={{
        width: '100%',
      }}
      value={value || ''}
    />
  );
}
