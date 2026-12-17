<template>
  <component :is="renderCustomElements(content)" v-if="content" />
</template>

<script setup lang="ts">
const { fetchPage, renderCustomElements } = useDrupalCe()
const page = await fetchPage(useRoute().path)
const content = unref(page)?.content
</script>