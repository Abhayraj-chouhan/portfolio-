import { motion } from 'framer-motion';

export default function SectionHeading({
  eyebrow,
  title,
  titleAccent,
  subtitle,
  align = 'left',
  className = '',
}) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`${isCentered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-indigo-300/90 mb-4 ${
            isCentered ? 'justify-center' : ''
          }`}
        >
          <span className="h-px w-6 bg-indigo-400/50" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-[-0.03em] leading-[1.12] text-zinc-100">
        {title}{' '}
        {titleAccent && <span className="text-accent-gradient">{titleAccent}</span>}
      </h2>
      {subtitle && (
        <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
