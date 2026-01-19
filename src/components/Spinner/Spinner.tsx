import React from 'react';
import { SpinnerProps } from './Spinner.types';
import './Spinner.css';

export const Spinner: React.FC<SpinnerProps> = ({
  size = 'md',
  variant = 'primary',
}) => {
  return (
    <div className={`spinner spinner--${size} spinner--${variant}`} role="status" aria-label="Loading">
      <div className="spinner__circle"></div>
    </div>
  );
};
