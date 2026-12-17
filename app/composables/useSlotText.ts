export function useSlotText() {
  const slots = useSlots()

  const flat = (nodes: any[]): string =>
    nodes
      .map((n) =>
        typeof n === 'string' ? n
        : typeof n?.children === 'string' ? n.children
        : Array.isArray(n?.children) ? flat(n.children)
        : '')
      .join('')

  const html = (name: string) => flat(slots[name]?.() ?? [])
  const linkTitle = (name: string) => slots[name]?.()?.[0]?.props?.title ?? ''

  return { html, linkTitle }
}