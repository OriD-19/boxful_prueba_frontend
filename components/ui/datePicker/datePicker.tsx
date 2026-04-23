'use client';

import { DatePicker } from 'antd';
import type { Dayjs } from 'dayjs';

export interface DatePickerInputProps {
  label: string;
  id?: string;
  placeholder?: string;
  value?: Dayjs | null;
  disabled?: boolean;
  required?: boolean;
  onDateChange?: (date: Dayjs | null, dateString: string | null) => void;
}

const DatePickerInput: React.FC<DatePickerInputProps> = ({
  label,
  id = 'date',
  placeholder = 'Select date',
  value,
  disabled = false,
  required = false,
  onDateChange,
}) => {
  return (
    <div className="mb-4">
      <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor={id}>
        {label}
      </label>

      <DatePicker
        className="w-full"
        disabled={disabled}
        id={id}
        onChange={onDateChange}
        placeholder={placeholder}
        required={required}
        value={value}
      />
    </div>
  );
};

export default DatePickerInput;
