export interface TextInputProps {
  label: string;
  placeholder?: string;
  id?: string;
  name?: string;
  type?: React.HTMLInputTypeAttribute;
  value?: string;
  required?: boolean;
  disabled?: boolean;
  onValueChange?: (value: string) => void;
}

const TextInput: React.FC<TextInputProps> = ({
  label,
  placeholder = 'Type here',
  id = 'text',
  name = 'text',
  type = 'text',
  value = '',
  required = false,
  disabled = false,
  onValueChange,
}) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onValueChange?.(event.target.value);
  };

  return (
    <div className="mb-4">
      <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor={id}>
        {label}
      </label>
      <input
        className="shadow appearance-none border rounded py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
        disabled={disabled}
        id={id}
        name={name}
        onChange={handleChange}
        placeholder={placeholder}
        required={required}
        type={type}
        value={value}
      />
    </div>
  );
};

export default TextInput;
