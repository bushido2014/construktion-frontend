<template>
  <section id="our-story" class="about-mission section-large">
       <div class="container">
        <div class="about-mission__content-top grid gap-24">
          <div class="about-mission__content-left">
            <h2 class="display-2">{{ misionTitleTop }}</h2>
            <div class="text-300 mb-48 mt-48">{{ misionTopText }}</div>
            <NuxtLink
            v-if="buttonPrimary?.buttonPrimaryTitle"
            class="btn btn-primary"
            :to="drupalHref(buttonPrimary.buttonPrimaryUri)"
          >
            {{ buttonPrimary.buttonPrimaryTitle }}
          </NuxtLink>
          </div>
          <div class="about-mission__content-right">
            <img
              v-if="topImg"
              :src="topImg.src"
              :alt="topImg.alt"
              class="about-mission__image-top"
              loading="lazy"
            >
          </div>
        </div>
        <div class="about-mission__content-bottom grid gap-24">
            <div class="about-mission__content-left">
               <img
              v-if="bottomImg"
              :src="bottomImg.src"
              :alt="bottomImg.alt"
              class="about-mission__image-bottom"
              loading="lazy"
            >
            </div>
          <div class="about-mission__content-right">
           
              <h2 class="display-2">{{ misionTitleBottom }}</h2>
          <div class="text-300 mb-48 mt-48">{{ misionBottomText }}</div>
          
          <NuxtLink
            v-if="buttonSecondary?.buttonSecondaryTitle"
            class="btn btn-secondary"
            :to="drupalHref(buttonSecondary.buttonSecondaryUri)"
          >
            {{ buttonSecondary.buttonSecondaryTitle }}
          </NuxtLink>
         
          </div>
        </div>
      </div>
  </section>
  </template>
  <script setup lang="ts">
const props = defineProps<{
      element?: string
  title?: string
  buttonPrimary?: {
    element?: string
    buttonPrimaryUri?: string
    buttonPrimaryResolvableUri?: string
    buttonPrimaryTitle?: string
    content?: string
  }
  buttonSecondary?: {
    element?: string
    buttonSecondaryUri?: string
    buttonSecondaryResolvableUri?: string
    buttonSecondaryTitle?: string
    content?: string
  }
    misionTitleTop?: string
    misionTopText?: string
    misionImageTop?: { element?: string; content?: string }
    misionImageBottom?: { element?: string; content?: string }
    misionTitleBottom?: string
    misionBottomText?: string
  
}>()


const topImg = computed(() => imgFromHtml(props.misionImageTop?.content))
const bottomImg = computed(() => imgFromHtml(props.misionImageBottom?.content))

</script>
  

<style scoped>
.about-mission__content-top {
    grid-template-columns: 1fr 1.58fr;
    margin-bottom: 80px;
}
.about-mission__content-bottom {
    grid-template-columns: 1.58fr 1fr;
}

.about-mission__image-top {
    width: 50vw;
    max-width: none;
    margin-right: -30px;
    display: flex;
    overflow: hidden;
}

.about-mission__image-bottom {
    object-fit: cover;
    width: 50vw;
    max-width: none;
    margin-left: -30px;
    overflow: hidden;
}

.about-mission__content-right h2 {
    margin-left: -150px;
}

.about-mission__content-left h2 {
    margin-right: -150px;
    z-index: 1;
    position:relative;
}

h2.display-2 {
    margin-top:var(--space-120);
}

@media (max-width: 992px) {
  .about-mission__content-top,
  .about-mission__content-bottom {
    grid-template-columns: 1fr;
    text-align: center;
  }
  .about-mission__content-left {
    padding-block-end: var(--space-40);
  }
  
  .about-mission__image-top,
.about-mission__image-bottom {
    width: 100%;
    max-width: 100%;
    height: auto;
    margin: 0;
    display: block;
}
  .about-mission__content-right h2{
  margin-left: initial;
}
.about-mission__content-left h2 {
  margin-right: initial;

}

}
</style>