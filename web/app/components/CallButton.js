import { telHref } from '../../lib/nav.mjs';

export default function CallButton({ phone }) {
  return (
    <a
      href={telHref(phone)}
      className="fixed bottom-4 right-4 z-40 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-brand-dark"
    >
      Call {phone}
    </a>
  );
}
