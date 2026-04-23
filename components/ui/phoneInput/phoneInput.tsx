export interface CountryCodeOption {
    label: string;
    value: string;
}

interface PhoneInputProps {
    label: string;
    placeholder?: string;
    id?: string;
    name?: string;
    value?: string;
    countryCode?: string;
    countryCodeOptions?: CountryCodeOption[];
    required?: boolean;
    disabled?: boolean;
    onPhoneChange?: (value: string) => void;
    onCountryCodeChange?: (value: string) => void;
}

const DEFAULT_COUNTRY_CODES: CountryCodeOption[] = [
    { label: 'US (+1)', value: '+1' },
    { label: 'SV (+503)', value: '+503' },
    { label: 'HN (+504)', value: '+504' },
    { label: 'GT (+502)', value: '+502' },
    { label: 'CR (+506)', value: '+506' },
];

const PhoneInput: React.FC<PhoneInputProps> = ({
    label,
    placeholder = 'Phone number',
    id = 'phone',
    name = 'phone',
    value = '',
    countryCode = '+1',
    countryCodeOptions = DEFAULT_COUNTRY_CODES,
    required = false,
    disabled = false,
    onPhoneChange,
    onCountryCodeChange,
}) => {
    const handlePhoneChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const numericOnlyValue = event.target.value.replace(/\D/g, '');
        onPhoneChange?.(numericOnlyValue);
    };

    const handleCountryCodeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        onCountryCodeChange?.(event.target.value);
    };

    return (
        <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor={id}>
                {label}
            </label>

            <div className="flex gap-2">
                <select
                    aria-label="Country code"
                    className="shadow border rounded py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-white"
                    disabled={disabled}
                    onChange={handleCountryCodeChange}
                    value={countryCode}
                >
                    {countryCodeOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>

                <input
                    className="flex-1 shadow appearance-none border rounded py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    disabled={disabled}
                    id={id}
                    inputMode="numeric"
                    name={name}
                    onChange={handlePhoneChange}
                    pattern="[0-9]*"
                    placeholder={placeholder}
                    required={required}
                    type="tel"
                    value={value}
                />
            </div>
        </div>
    );
};

export default PhoneInput;
