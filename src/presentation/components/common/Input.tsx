interface InputProps {
      value: string;
      onChange: (value: string) => void;
      placeholder?: string;
      type?: 'text' | 'email' | 'password';
      disabled?: boolean;
      error?: string;
      className?: string;
}

export function Input({
      value,
      onChange,
      placeholder,
      type = 'text',
      disabled = false,
      error,
      className = '',
}: InputProps) {
      return (
      <div className="w-full">
            <input
                  type={type}
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  placeholder={placeholder}
                  disabled={disabled}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                  error ? 'border-red-500' : 'border-gray-300'
                  } ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'} ${className}`}
            />
            {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
      </div>
      );
}