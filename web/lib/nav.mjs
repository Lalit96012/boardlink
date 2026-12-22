export function isActive(pathname, href) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function telHref(phone) {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}
