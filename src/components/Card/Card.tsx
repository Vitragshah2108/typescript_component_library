import React from 'react';
import { CardProps } from './Card.types';
import './Card.css';

export const Card: React.FC<CardProps> = ({ title, children }) => {
  return (
    <div className="card">
      {title && <div className="card__title">{title}</div>}
      <div className="card__content">{children}</div>
    </div>
  );
};
