// Extrage src și alt dintr-un fragment <img> trimis de Drupal
export function imgFromHtml(html?: string) {
  if (!html) return null
  const src = html.match(/src="([^"]+)"/)?.[1]
  if (!src) return null
  const alt = html.match(/alt="([^"]*)"/)?.[1] ?? ''
  return { src: src.replace(/&amp;/g, '&'), alt }
}

export function joinHtml(v?: string | string[]) {
  return Array.isArray(v) ? v.join('') : v ?? ''
}

export function drupalHref(uri?: string) {
  if (!uri) return '#'
  return uri.replace(/^internal:/, '') || '#'
}

export function normalizeSocial(block: any) {
  if (!block) return undefined
  const src = block.props ?? block
  const items = src.socialItem ?? []
  return {
    socialTitle: src.socialTitle,
    socialItem: Array.isArray(items) ? items : [items],
  }
}