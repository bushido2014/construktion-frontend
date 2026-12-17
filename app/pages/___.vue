<template>
  <component :is="renderCustomElements(content)" v-if="content" />
</template>

<script setup lang="ts">
const { fetchPage, renderCustomElements } = useDrupalCe()
const page: any = await fetchPage('/')
const content = unref(page)?.content
</script>