/**
 * The built stylesheet's own picture backgrounds, sized for phones.
 *
 * `bg-[url('/images/x.webp')]` is written into the stylesheet at build time,
 * so no component can choose a copy for it. When the site is built for
 * publishing (VITE_PICTURE_SIZES=1, after picture-sizes.sh has made
 * `<name>.w720.webp` and `<name>.w1080.webp` beside every picture), each such
 * rule at the top level of the sheet gets two media rules after it: a phone
 * is drawn the 720px copy, a tablet the 1080px one, and a wider screen keeps
 * the picture itself. Rules inside an at-rule are left as they are.
 */
const RULE = /([^{}@]+)\{([^{}]*?)background-image:\s*url\((["']?)(\/images\/[^)"']+?)\.(?:webp|jpe?g|png)\3\)([^{}]*)\}/g;

export function sizedBackgrounds(css: string): string {
  const phone: string[] = [];
  const tablet: string[] = [];
  let depth = 0;
  let at = 0;
  for (const m of css.matchAll(RULE)) {
    const start = m.index ?? 0;
    for (; at < start; at++) {
      if (css[at] === "{") depth++;
      else if (css[at] === "}") depth--;
    }
    if (depth !== 0) continue;
    const selector = m[1].trim();
    if (!selector) continue;
    phone.push(`${selector}{background-image:url(${m[4]}.w720.webp)}`);
    tablet.push(`${selector}{background-image:url(${m[4]}.w1080.webp)}`);
  }
  if (phone.length === 0) return css;
  return `${css}\n@media (max-width:720px){${phone.join("")}}\n@media (min-width:721px) and (max-width:1080px){${tablet.join("")}}\n`;
}
