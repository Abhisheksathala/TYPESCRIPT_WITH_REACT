// resuse
import type { ComponentProps, CSSProperties } from 'react';
type ButtonBaseProps = ComponentProps<'button'>;
type buttonProps = ButtonBaseProps & {
  variant?: 'primary' | 'secondary';
};

export function Button({ variant = 'primary', style, ...rest }: buttonProps) {
  const base: CSSProperties = {
    padding: '10px',
  };

  return <button style={{ ...base, ...style }} {...rest} />;
}
