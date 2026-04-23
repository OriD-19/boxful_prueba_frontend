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
  placeholder = 'Selecciona una fecha',
  value,
  disabled = false,
  required = false,
  onDateChange,
}) => {
  return (
    <div className="space-y-1">
      <label className="ui-field-label" htmlFor={id}>
        {label}
      </label>

      <DatePicker
        className="ui-ant-picker"
        disabled={disabled}
        id={id}
        onChange={onDateChange}
        placeholder={placeholder}
        required={required}
        style={{ width: '100%', height: '1.8rem' }}
        value={value}
      />
    </div>
  );
};

export default DatePickerInput;
