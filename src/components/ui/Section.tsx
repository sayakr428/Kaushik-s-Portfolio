import React from 'react';
import { cn } from '../../utils/cn';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export const Section: React.FC<SectionProps> = ({ children, className, id, ...props }) => {
  return (
    <section 
      id={id}
      className={cn("py-20 px-6 md:px-12 max-w-7xl mx-auto relative z-10", className)}
      {...props}
    >
      {children}
    </section>
  );
};
