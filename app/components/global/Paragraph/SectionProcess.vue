<template>
<section class="home-process section-large">
    <div class="container">
        <div class="home-process__inner mb-48">
<h2 class="mb-48 display-2">{{ title }}</h2>
<div class="home-process__inner-btn flex gap-24">
    <NuxtLink
  v-if="buttonPrimaryIcon?.buttonPrimaryIconTitle"
  class="btn btn-primary flex gap-12 items-center"
  :to="drupalHref(buttonPrimaryIcon.buttonPrimaryIconUri)"
>
  <span>{{ buttonPrimaryIcon.buttonPrimaryIconTitle }}</span>
  <Icon name="fa7-solid:arrow-right" />
</NuxtLink>
        <NuxtLink
            v-if="buttonSecondary?.buttonSecondaryTitle"
            class="btn btn-secondary"
            :to="drupalHref(buttonSecondary.buttonSecondaryUri)"
          >
            {{ buttonSecondary.buttonSecondaryTitle }}
          </NuxtLink>
</div>
        </div>

        <div v-if="processCard?.length" class="process-wrapp grid grid-3 gap-32 mt-48">
          <div v-for="(item, i) in processCard" :key="i" class="procces-card flex gap-16">
              <div class="process-label display-2">{{ item.label }}</div>
            <div class="display-3">{{ item.title }}</div>
          <div class="text-300">{{ item.shortDescription }}</div>
         
          </div>
        </div>
       
    </div>
</section>
</template>
<script setup lang="ts">
defineProps<{
  element?: string
  title?: string
  created?: string
  buttonPrimaryIcon?: {
    element?: string
    buttonPrimaryIconUri?: string
    buttonPrimaryIconResolvableUri?: string
    buttonPrimaryIconTitle?: string
    content?: string
  }
  buttonSecondary?: {
    element?: string
    buttonSecondaryUri?: string
    buttonSecondaryResolvableUri?: string
    buttonSecondaryTitle?: string
    content?: string
  }
  processCard?: { title?: string; shortDescription?: string; label?: string;  }[];
}>()


</script>
<style scoped>
.home-process {
    margin-bottom: 120px;
}
.process-wrapp {
    align-items: start;
}
.home-process__inner {
    max-width: 460px;
}
.process-label {
   color: var(--neutral-400);
}
.procces-card {
    flex-direction: column;
    border-bottom: 1px solid var(--neutral-300);
    padding-bottom: 40px;
}
.procces-card:nth-child(1) {
    transform: translateY(120px);
}

.procces-card:nth-child(3) {
    transform: translateY(-120px);
}

@media (max-width: 992px) { 
 
  .procces-card:nth-child(1),.procces-card:nth-child(3) {
    transform: initial;
}


}
</style>