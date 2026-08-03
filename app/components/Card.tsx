import React, { useState } from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverElevate?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, hoverElevate = true, children, style, ...props }, ref) => {
    const [isHovered, setIsHovered] = useState(false);

    const baseStyle: React.CSSProperties = {
      backgroundColor: 'var(--color-surface-light)',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--color-border-light)',
      padding: 'var(--space-8)',
      transition: 'all 300ms cubic-bezier(0.16, 1, 0.3, 1)',
      transform: isHovered && hoverElevate ? 'translateY(-2px)' : 'translateY(0)',
      boxShadow: isHovered && hoverElevate ? 'var(--shadow-md)' : 'none',
      ...style,
    };

    return (
      <div
        ref={ref}
        style={baseStyle}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';
