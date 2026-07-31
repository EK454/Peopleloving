import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  variant = 'light',
}) => (
  <img
    src={variant === 'dark' ? '/images/logo2.png' : '/images/logo.png'}
    alt="사람사랑유학원"
    className={`h-12 w-auto object-contain ${className}`}
  />
);

export default Logo;
