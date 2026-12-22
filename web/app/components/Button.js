import Link from 'next/link';

const base =
  'inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50';
const primary = 'bg-brand text-white hover:bg-brand-dark';
const secondary = 'border border-ink/30 bg-white text-ink hover:bg-ink/5';

export default function Button({ children, href, variant = 'primary', className = '', ...props }) {
  const cls = `${base} ${variant === 'secondary' ? secondary : primary} ${className}`;
  if (href) return <Link href={href} className={cls} {...props}>{children}</Link>;
  return <button type="button" className={cls} {...props}>{children}</button>;
}
