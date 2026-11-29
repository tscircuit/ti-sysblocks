const NAMED_HTML_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  plusmn: "±",
  deg: "°",
  micro: "µ",
  sup2: "²",
  sup3: "³",
  reg: "®",
  trade: "™",
  copy: "©",
  times: "×",
  Omega: "Ω",
  omega: "ω",
  ndash: "–",
  mdash: "—",
}

export function decodeHtmlEntities(rawText: string): string {
  return rawText
    .replace(
      /&(?:#(\d+)|#x([0-9a-fA-F]+)|([a-zA-Z0-9]+));/g,
      (
        fullMatch,
        decimalCode?: string,
        hexCode?: string,
        entityName?: string,
      ) => {
        if (decimalCode !== undefined) {
          return String.fromCodePoint(Number.parseInt(decimalCode, 10))
        }
        if (hexCode !== undefined) {
          return String.fromCodePoint(Number.parseInt(hexCode, 16))
        }
        return (entityName && NAMED_HTML_ENTITIES[entityName]) ?? fullMatch
      },
    )
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim()
}
