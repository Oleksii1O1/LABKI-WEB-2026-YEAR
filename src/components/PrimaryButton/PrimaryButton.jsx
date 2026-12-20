import React from 'react';
import './PrimaryButton.css';

function PrimaryButton({
  children,
  onClick,
  variant = 'primary',
  type = 'button',
  disabled = false,
  className = ''
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`primary-btn primary-btn--${variant} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default PrimaryButton;
