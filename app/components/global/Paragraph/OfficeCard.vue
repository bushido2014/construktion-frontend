<template>
  <div class="office-card grid grid-2 gap-48">
   <div v-if="image" class="office-card__image">
      <img :src="image.src" :alt="image.alt" loading="lazy">
    </div>
    <div class="office-card__content">
      <h2 class="display-2">{{ title }}</h2>
      <hr class="office-card__divider">
      <h3 class="display-3 mb-32">{{ label }}</h3>
      <p>{{ shortDescription }}</p>
      <div class="text-200 mb-16 mt-16">Email address</div>
      <a class="email" :href="`mailto:${emailAddress}`">{{ emailAddress }}</a>
       <hr class="office-card__divider">
    </div>
   

  </div>
</template>

<script setup lang="ts">
defineProps<{
    title?: string
    image?: { src: string; alt: string } | null
    shortDescription?: string
    label?: string
    emailAddress?: string
}>()
</script>
<style scoped>
.office-card__divider {
    border: 1px solid var(--neutral-300);
    margin-block: var(--space-40);
}
.email {
  font-weight: 600;
}
@media (max-width: 1042px) {
  .office-card {
    grid-template-columns: 1fr;
  }
  
}
</style>


