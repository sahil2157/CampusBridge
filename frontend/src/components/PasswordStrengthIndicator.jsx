// components/PasswordStrengthIndicator.jsx
import React from 'react';

const PasswordStrengthIndicator = ({ password }) => {
  const calculateStrength = () => {
    let strength = 0;
    
    if (password.length >= 8) strength += 20;
    if (password.length >= 12) strength += 10;
    if (/[A-Z]/.test(password)) strength += 20;
    if (/[a-z]/.test(password)) strength += 20;
    if (/[0-9]/.test(password)) strength += 15;
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) strength += 15;
    
    return strength;
  };

  const strength = calculateStrength();
  
  const getStrengthInfo = () => {
    if (strength < 40) return { text: 'Weak', color: 'danger', width: '25%' };
    if (strength < 70) return { text: 'Fair', color: 'warning', width: '50%' };
    if (strength < 90) return { text: 'Good', color: 'info', width: '75%' };
    return { text: 'Strong', color: 'success', width: '100%' };
  };

  const info = getStrengthInfo();

  if (!password) return null;

  return (
    <div className="mt-2">
      <div className="d-flex justify-content-between align-items-center mb-1">
        <small className="text-muted">Password Strength:</small>
        <small className={`text-${info.color} fw-bold`}>{info.text}</small>
      </div>
      <div className="progress" style={{ height: '5px' }}>
        <div
          className={`progress-bar bg-${info.color}`}
          role="progressbar"
          style={{ width: info.width }}
          aria-valuenow={strength}
          aria-valuemin="0"
          aria-valuemax="100"
        ></div>
      </div>
    </div>
  );
};

export default PasswordStrengthIndicator;