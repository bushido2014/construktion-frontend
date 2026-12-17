<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
<script setup lang="ts">
const route = useRoute()

const bodyClass = computed(() => {
  const parts = route.path.split('/').filter(Boolean)
  return parts.length ? `page-${parts.join('-')}` : 'page-home'
})

useHead({
  bodyAttrs: {
    class: bodyClass,
  },
})
</script>

