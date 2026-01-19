export type SpinnerSize = 'sm' | 'md' | 'lg';
export type SpinnerVariant = 'primary' | 'secondary' | 'success' | 'danger';

export interface SpinnerProps {
  size?: SpinnerSize;
  variant?: SpinnerVariant;
}
