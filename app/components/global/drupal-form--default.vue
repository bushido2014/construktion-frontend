<template>
  <section class="section-large">
    <div class="container">
  <div class="drupal-form-wrap" v-html="markup" />
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{
  formId?: string
  attributes?: any
  method?: string
  type?: string
  title?: string
}>()

const slots = useSlots()
const route = useRoute()

function slotText(name: string): string {
  const flat = (list: any[]): string =>
    list
      .map((n) =>
        typeof n === 'string' ? n
        : typeof n?.children === 'string' ? n.children
        : Array.isArray(n?.children) ? flat(n.children)
        : '',
      )
      .join('')
  return flat(slots[name]?.() ?? [])
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const markup = computed(() => {
  const cls = Array.isArray(props.attributes?.class)
    ? [...new Set<string>(props.attributes.class)].join(' ')
    : ''
  return (
    slotText('prefix') +
    `<form method="${esc(props.method || 'post')}" action="${esc(route.fullPath)}" class="drupal-form ${esc(cls)}">` +
    slotText('default') +
    '</form>' +
    slotText('suffix')
  )
})
</script>

<style>
.drupal-form label { display: block; margin-bottom: 0.325rem; }
.drupal-form input[type='text'],
.drupal-form input[type='email'] { padding: 0.5rem; margin-bottom: 0.75rem; max-width: 100%; }
</style>