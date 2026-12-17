<template>
<section class="home-cta">
  <div class="container">
   <div class="home-cta__inner grid">
    <div class="content">
    <h1 class="mb-24 display-1">{{ title }}</h1>
       <p class="lead">{{ shortDescription }}</p>
    </div>
<div class="btn-cta">
  
   <NuxtLink
  v-if="buttonPrimaryIcon?.buttonPrimaryIconTitle"
  class="btn btn-primary btn-white flex align-center gap-12"
  :to="drupalHref(
    buttonPrimaryIcon.buttonPrimaryIconResolvableUri ||
    buttonPrimaryIcon.buttonPrimaryIconUri
  )"
>
  <span>{{ buttonPrimaryIcon.buttonPrimaryIconTitle }}</span>
  <Icon name="fa7-solid:arrow-right" />
</NuxtLink>

</div>

   
    
       
   </div>
   <div class="bg-cta">
 <img
  v-if="big"
  :src="big.src"
  :alt="big.alt"
  loading="lazy"
>
   </div>
    
  </div>
</section>
</template>
<script setup lang="ts">
interface ImageBig {
  element?: string
  content?: string
}

const props = defineProps<{
  uid?: string
  title?: string
  created?: string
  buttonPrimaryIcon?: {
    element?: string
    buttonPrimaryIconUri?: string
    buttonPrimaryIconResolvableUri?: string
    buttonPrimaryIconTitle?: string
    content?: string
  }
  shortDescription?:string
  imageBig?: ImageBig
}>()



const big = computed(() => imgFromHtml(props.imageBig?.content))
</script>
<style scoped>
.home-cta {
    position: relative;
  z-index: 0;
  min-height: 700px;
  padding: 0;
  display: flex;
  align-items: stretch;
  isolation: isolate;
  overflow: hidden;
}

.home-cta__inner {
  position: relative;
  z-index: 2;
  width: 100%;
  min-height: 700px;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 40px;
}

.content {
  max-width: 800px;
}
.bg-cta {
  position: absolute;
  z-index: -1;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
}

.bg-cta::after {
  content: "";
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.42);
}

.bg-cta img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.content h1, .content p {
  color: var(--neutral-100);
}

@media (max-width: 992px) { /* Punctul a fost șters */
  .home-cta__inner {
    grid-template-columns: 1fr;
  }
}


</style>
