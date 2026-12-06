export function parseAdsTxt(content) {
  const valid = [], invalid = [];
  for (const raw of content.split(/\r?\n/)) {
    const l = raw.split('#')[0].trim();
    if (!l) continue;
    const parts = l.split(',').map(s => s.trim());
    if (parts.length >= 3 && /^(DIRECT|RESELLER)$/i.test(parts[2])) valid.push(parts);
    else invalid.push(raw);
  }
  return { validCount: valid.length, invalid };
}
