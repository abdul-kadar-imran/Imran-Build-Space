import { ReactNode } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface SectionProps {
  id: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
}

export default function Section({ id, title, subtitle, children, className, dark = true }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'relative py-24 px-6 md:px-12 overflow-hidden',
        dark ? 'bg-workspace-dark' : 'bg-white/5 backdrop-blur-sm',
        className
      )}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {(title || subtitle) && (
          <div className="mb-16">
            {subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-accent-blue font-bold uppercase tracking-[0.2em] text-xs mb-3"
              >
                {subtitle}
              </motion.p>
            )}
            {title && (
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-extrabold text-white tracking-tight"
              >
                {title}
              </motion.h2>
            )}
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '80px' }}
              viewport={{ once: true }}
              className="h-1.5 bg-gradient-to-r from-accent-blue to-accent-violet rounded-full mt-6"
            />
          </div>
        )}
        {children}
      </div>
      
      {/* Background Accents */}
      {dark && (
        <>
          <div className="absolute top-0 left-0 w-full h-full grid-pattern opacity-10 pointer-events-none" />
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-accent-blue/5 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-accent-violet/5 rounded-full blur-[120px] pointer-events-none" />
        </>
      )}
    </section>
  );
}
