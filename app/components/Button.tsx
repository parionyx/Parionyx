import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', fullWidth, children, style, ...props }, ref) => {
    
    // Design System Token Mapping
    const baseStyle: React.CSSProperties = {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 600,
      transition: 'all 150ms cubic-bezier(0.16, 1, 0.3, 1)',
      cursor: 'pointer',
      width: fullWidth ? '100%' : 'auto',
      outline: 'none',
      border: 'none',
    };

    // Variant Styles
    const variants: Record<string, React.CSSProperties> = {
      primary: {
        backgroundColor: 'var(--color-text-primary)',
        color: 'var(--color-surface-light)',
        borderRadius: 'var(--radius-full)',
      },
      secondary: {
        backgroundColor: 'var(--color-surface-light)',
        color: 'var(--color-text-primary)',
        border: '1px solid var(--color-border-light)',
        borderRadius: 'var(--radius-full)',
        boxShadow: 'var(--shadow-sm)',
      },
      ghost: {
        backgroundColor: 'transparent',
        color: 'var(--color-text-muted)',
        borderRadius: 'var(--radius-md)',
      },
      accent: {
        backgroundColor: 'var(--color-brand-primary)',
        color: 'var(--color-surface-light)',
        borderRadius: 'var(--radius-full)',
        boxShadow: 'var(--shadow-glow)',
      }
    };

    // Size Styles
    const sizes: Record<string, React.CSSProperties> = {
      sm: {
        padding: 'var(--space-2) var(--space-4)',
        fontSize: 'var(--font-size-0)',
      },
      md: {
        padding: '12px var(--space-6)',
        fontSize: 'var(--font-size-fluid-0)',
      },
      lg: {
        padding: '16px var(--space-8)',
        fontSize: 'var(--font-size-fluid-1)',
      }
    };

    const combinedStyle = {
      ...baseStyle,
      ...variants[variant],
      ...sizes[size],
      ...style,
    };

    return (
      <button
        ref={ref}
        style={combinedStyle}
        {...props}
        onMouseDown={(e) => {
            e.currentTarget.style.transform = 'scale(0.97)';
            if (props.onMouseDown) props.onMouseDown(e);
        }}
        onMouseUp={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            if (props.onMouseUp) props.onMouseUp(e);
        }}
        onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            // Handle hover states manually since we are using inline styles for the demo
            if (variant === 'ghost') e.currentTarget.style.color = 'var(--color-text-muted)';
            if (props.onMouseLeave) props.onMouseLeave(e);
        }}
        onMouseEnter={(e) => {
            if (variant === 'ghost') e.currentTarget.style.color = 'var(--color-text-primary)';
            if (props.onMouseEnter) props.onMouseEnter(e);
        }}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
