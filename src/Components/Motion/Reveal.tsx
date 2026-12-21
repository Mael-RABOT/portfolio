import React from 'react';

interface RevealProps {
  children: React.ReactNode;
  /** Kept for compatibility, unused: the site has no scroll animation */
  delay?: number;
  className?: string;
  as?: 'div' | 'li';
}

/** Plain wrapper. It used to fade its content in on scroll; the redesign has no animation. */
export const Reveal: React.FC<RevealProps> = ({ children, className, as = 'div' }) => {
  const Component = as as React.ElementType;
  return <Component className={className || undefined}>{children}</Component>;
};
