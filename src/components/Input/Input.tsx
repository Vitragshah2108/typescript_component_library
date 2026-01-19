import React from 'react';
import { InputProps } from './Input.types';
import './Input.css';

export const Input: React.FC<InputProps> = ({
  value,
  onChange,
  placeholder,
  disabled = false,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    if (!disabled) {
      onChange(e.target.value);
    }
  };

  return (
    <input
      className={`input ${disabled ? 'input--disabled' : ''}`}
      type="text"
      value={value}
      onChange={handleChange}
      placeholder={placeholder}
      disabled={disabled}
    />
  );
};
