import React from 'react';
import styles from './Button.module.css';

export function Button({
  children,
  variant = 'primary', // primary, secondary, outline, text
  size = 'medium', // small, medium, large
  className = '',
  type = 'button',
  disabled = false,
  onClick = null,
  ...props
}) {
  const buttonClasses = [
    styles.button,
    styles[variant],
    styles[size],
    className
  ].filter(Boolean).join(' ');

  return (
    <button
      type={type}
      className={buttonClasses}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button; 