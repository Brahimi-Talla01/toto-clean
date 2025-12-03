import React from 'react';

interface ButtonProps {
      children: React.ReactNode;
      onClick?: (event: React.MouseEvent<HTMLButtonElement> | any) => void | Promise<void>;
      variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
      size?: 'sm' | 'md' | 'lg';
      disabled?: boolean;
      type?: 'button' | 'submit' | 'reset';
      className?: string;
}

export function Button({
      children,
      onClick,
      variant = 'primary',
      size = 'md',
      disabled = false,
      type = 'button',
      className = '',
}: ButtonProps) {
      const baseStyles = 'font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';
      
      const variantStyles = {
            primary: 'bg-blue-500 hover:bg-blue-600 text-white focus:ring-blue-500 disabled:bg-blue-300',
            secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800 focus:ring-gray-500 disabled:bg-gray-100',
            danger: 'bg-red-500 hover:bg-red-600 text-white focus:ring-red-500 disabled:bg-red-300',
            ghost: 'bg-transparent hover:bg-gray-100 text-gray-700 focus:ring-gray-500',
      };
      
      const sizeStyles = {
            sm: 'px-3 py-1.5 text-sm',
            md: 'px-4 py-2 text-base',
            lg: 'px-6 py-3 text-lg',
      };

      return (
            <button
                  type={type}
                  onClick={onClick}
                  disabled={disabled}
                  className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className} ${
                  disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
                  }`}
            >
                  {children}
            </button>
      );
}