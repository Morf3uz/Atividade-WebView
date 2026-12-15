export function dominioPermitido(url, dominios) {
  try {
    const { protocol, hostname } = new URL(url);
    if (protocol !== 'https:') return false;
    return dominios.some((d) => hostname === d || hostname.endsWith('.' + d));
  } catch {
    return false;
  }
}
