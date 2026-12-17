
<template>
  <section id="about" class="home-about section-large">
    <div class="container">
      <div class="section-title">
        <h2 class="display-2 mb-48">
          {{ title }}
        </h2>
      </div>
<div class="about-home-img mb-48">
      <img
        v-if="img"
        :src="img.src"
        :alt="img.alt"
        class="about__image"
      >
  <div class="bg-img"></div>
</div>
       <div class="about__text grid grid-2 gap-40">
       <div v-html="leftHtml" />
  <div v-html="rightHtml" /> 
      </div>
 <div class="about__link">
     
      <div class="btn-link mt-48 text-center mb-48 flex justify-center">
        <NuxtLink
          v-if="buttonPrimaryIcon?.buttonPrimaryIconTitle"
          class="btn btn-primary flex items-center gap-12"
          :to="drupalHref(buttonPrimaryIcon.buttonPrimaryIconResolvableUri || buttonPrimaryIcon.buttonPrimaryIconUri)"
        >
           <span>{{ buttonPrimaryIcon.buttonPrimaryIconTitle }}</span> 
          <Icon name="fa7-solid:arrow-right" />
        </NuxtLink>
      </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{
  title?: string
  image?: { content?: string }
  homeAboutTextLeft?: string | string[]
  homeAboutTextRight?: string | string[]
  buttonPrimaryIcon: {
  element?: string
  buttonPrimaryIconUri?: string
  buttonPrimaryIconResolvableUri?: string
  buttonPrimaryIconTitle?: string
  content?: string
  }
}>()


const leftHtml = computed(() => joinHtml(props.homeAboutTextLeft))
const rightHtml = computed(() => joinHtml(props.homeAboutTextRight))

const img = computed(() => imgFromHtml(props.image?.content))

</script>
<style scoped>
.home-about .section-title{
  max-width:650px;
  text-align:center;
  margin:0 auto;
}

.about-home-img {
  position: relative;
  overflow: hidden;
  isolation: isolate;
}

.about__image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.bg-img {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: rgba(0, 0, 0, 0.42);
  pointer-events: none;
}
</style>
