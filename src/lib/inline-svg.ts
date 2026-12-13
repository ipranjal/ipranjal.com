export function inlineSvg(markup: string, decorative = true) {
  const suffix = crypto.randomUUID();
  const unique = markup
    .replace(/\bid="([^"]+)"/g, (_, id) => `id="${id}-${suffix}"`)
    .replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${id}-${suffix})`)
    .replace(/aria-labelledby="([^"]+)"/g, (_, ids: string) => `aria-labelledby="${ids.split(' ').map(id => `${id}-${suffix}`).join(' ')}"`);
  return decorative ? unique.replace('<svg ', '<svg aria-hidden="true" focusable="false" ') : unique;
}
