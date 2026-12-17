export async function useWebformBlocks() {
  const route = useRoute()
  const { fetchPage } = useDrupalCe()
  const page: any = await fetchPage(route.path, { query: route.query })

  return computed(
    () =>
      Object.values(unref(page)?.blocks?.content ?? {})
        .map((b: any) => b?.slots?.default)
        .filter(Boolean) as string[],
  )
}