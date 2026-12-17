<template>
    <div class="team-about-contact flex flex-column justify-center">
      <div class="display-2 mb-24">{{ title }}</div>
       <div class="text-300">{{ shortDescription }}</div>
        <div class="button-wrapp">
          <NuxtLink
          v-if="buttonPrimaryWhiteIcon?.buttonPrimaryWhiteIconTitle"
          class="btn btn-secondary"
          :to="drupalHref(buttonPrimaryWhiteIcon.buttonPrimaryWhiteIconResolvableUri || buttonPrimaryWhiteIcon.buttonPrimaryWhiteIconUri)"
>
          {{ buttonPrimaryWhiteIcon.buttonPrimaryWhiteIconTitle }}
          </NuxtLink>
        </div>
    </div>
</template>
<script setup lang="ts">
defineProps<{
  element?: string
  title?: string
  shortDescription?:string
  buttonPrimaryWhiteIcon?: {
  buttonPrimaryWhiteIconUri?: string
  buttonPrimaryWhiteIconResolvableUri?: string
  buttonPrimaryWhiteIconTitle?: string
}
  
}>()

</script>
<style scoped>
.team-about-contact {
  text-align: center;
  background-color: var(--color-primary);
  color: var(--neutral-100);
  padding: 140px 60px;
}
.button-wrapp {
  margin-block: var(--space-48);
}

</style>