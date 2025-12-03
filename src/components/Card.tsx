import React from 'react';

interface CardProps {
  children: React.ReactNode;
  variant?: 'light' | 'dark';
  className?: string;
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  variant = 'light',
  className = '',
  hoverable = true
}) => {
  const variants = {
    light: 'bg-white text-[var(--color-navy)]',
    dark: 'bg-[var(--color-navy)] text-[var(--color-cream)]'
  };

  const hoverClass = hoverable 
    ? 'hover:shadow-lg' 
    : '';

  return (
    <div 
      className={`
        p-12 rounded-lg 
        shadow-sm transition-luxury 
        ${variants[variant]} 
        ${hoverClass}
        ${className}
      `}
    >
      {children}
    </div>
  );
};

interface IconCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  variant?: 'light' | 'dark';
}

export const IconCard: React.FC<IconCardProps> = ({ 
  icon, 
  title, 
  description,
  variant = 'light'
}) => {
  return (
    <Card variant={variant}>
      <div className="flex flex-col items-center text-center space-y-4">
        <div className={`text-5xl ${variant === 'dark' ? 'opacity-90' : ''}`}>
          {icon}
        </div>
        <h3 className="font-serif text-xl md:text-2xl">
          {title}
        </h3>
        <p className={`font-light leading-relaxed ${variant === 'dark' ? 'text-[var(--color-cream)] opacity-90' : ''}`}>
          {description}
        </p>
      </div>
    </Card>
  );
};
