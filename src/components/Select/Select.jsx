import React from 'react';
import './Select.css';

function Select({
  id,
  name,
  label,
  value,
  onChange,
  options = [],
  className = ''
}) {
  return (
    <div className={`select-field-group ${className}`}>
      {label && (
        <label htmlFor={id} className="select-label">
          {label}
        </label>
      )}
      <div className="select-wrapper">
        <select
          id={id}
          name={name || id}
          value={value}
          onChange={onChange}
          className="custom-select"
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <span className="select-arrow" aria-hidden="true"></span>
      </div>
    </div>
  );
}

export default Select;
