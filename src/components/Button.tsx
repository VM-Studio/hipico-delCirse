import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  href?: string;
  onClick?: () => void;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  href, 
  onClick,
  className = ''
}) => {
  const baseStyles = "inline-block px-10 py-4 font-medium tracking-luxury uppercase text-sm cursor-pointer text-center rounded-md transition-luxury";
  
  const variants = {
    primary: "bg-[var(--color-navy)] text-[var(--color-cream)] hover:bg-opacity-90",
    secondary: "bg-[var(--color-cream)] text-[var(--color-navy)] border border-[var(--color-navy)] hover:bg-[var(--color-navy)] hover:text-[var(--color-cream)]",
    outline: "bg-transparent text-[var(--color-cream)] border-2 border-[var(--color-cream)] hover:bg-[var(--color-cream)] hover:text-[var(--color-navy)]"
  };

  const classes = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
};
