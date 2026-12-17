<template>
  <section class="about-hero">
  <div class="about-hero__bg"></div>
    <div class="container about-hero__inner">

<div class="about-hero__content-top grid gap-24 mb-48">
<div> <h1 class="display-1">{{ title }}</h1></div>
<div v-if="buttonPrimary?.buttonPrimaryTitle || buttonSecondary?.buttonSecondaryTitle" 
class="about-hero__buttons flex gap-24 items-center justify-start flex-wrap">

          <NuxtLink
            v-if="buttonPrimary?.buttonPrimaryTitle"
            class="btn btn-primary btn-white"
            :to="drupalHref(buttonPrimary.buttonPrimaryUri)"
          >
            {{ buttonPrimary.buttonPrimaryTitle }}
          </NuxtLink>
          <NuxtLink
            v-if="buttonSecondary?.buttonSecondaryTitle"
            class="btn btn-secondary btn-transparent"
            :to="drupalHref(buttonSecondary.buttonSecondaryUri)"
          >
            {{ buttonSecondary.buttonSecondaryTitle }}
          </NuxtLink>
        </div>
</div>

      <div class="about-hero__content-bottom grid gap-24">
       <div class="about-img__left">
         <img
          v-if="small"
          :src="small.src"
          :alt="small.alt"
          class="about-hero__small"
          loading="lazy"
        >
       </div>

        <div class="about-img__right">
        <img
          v-if="big"
          :src="big.src"
          :alt="big.alt"
          class="about-hero__big"
          loading="lazy"
        >
        <div class="about-hero__counters-wrapper mt-48">
          <div v-if="counter?.length" class="flex gap-40 justify-around flex-wrap">
          <div v-for="(c, i) in counter" :key="i">
            <div class="display-1">{{ c.counterLabel }}</div>
            <div class="text-300">{{ c.counterText }}</div>
          </div>
        </div>

        </div>
      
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
  counter?: {
    element?: string
    counterLabel?: string
    counterText?: string
  }[]
  imageBig?: { element?: string; content?: string }
  imageSmall?: { element?: string; content?: string }
}>()


const big = computed(() => imgFromHtml(props.imageBig?.content))
const small = computed(() => imgFromHtml(props.imageSmall?.content))
</script>

<style scoped>

.about-hero {
  position: relative;
  isolation: isolate;
  padding: 200px 0 80px;
  background-color: var(--color-primary);
}

.about-hero__bg {
  position: absolute;
  inset: 0;
  background-color: var(--color-primary);
  z-index: 0;
}

.about-hero__inner {
  position: relative;
  z-index: 1;
  min-width: 0;
}

/* Top content */

.about-hero__content-top {
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 24px;
  margin-bottom: 48px;
  min-width: 0;
}

.about-hero__content-top > div {
  min-width: 0;
}

.about-hero h1 {
  color: var(--neutral-100);
  margin: 0;
}

/* Buttons */

.about-hero__buttons {
  justify-content: flex-end;
}

/* Images */

.about-hero__content-bottom {
  grid-template-columns: minmax(0, 1fr) minmax(0, 2.05fr);
  gap: 24px;
  align-items: start;
  min-width: 0;
}

.about-img__left,
.about-img__right {
  min-width: 0;
}

.about-hero__content-bottom img {
  display: block;
  width: 100%;
  max-width: 100%;
  height: auto;
  object-fit: cover;
  border-radius: 8px;
}

/* Counters */

.about-hero__counters-wrapper {
  margin-top: 48px;
  color: var(--neutral-100);
}

.about-hero__counters-wrapper > div {
  gap: 40px;
  justify-content: space-around;
  flex-wrap: wrap;
}

/* Tablet */

@media (max-width: 992px) {
  .about-hero__content-top,
  .about-hero__content-bottom {
    grid-template-columns: minmax(0, 1fr);
  }

  .about-hero__buttons {
    justify-content: flex-start;
  }

  .about-img__left {
    max-width: 100%;
  }
}

/* Mobile */

@media (max-width: 768px) {
  .about-hero {
    padding: 140px 0 60px;
  }

  .about-hero__content-top {
    gap: 24px;
    margin-bottom: 32px;
  }

  .about-hero h1 {
    font-size: clamp(2.5rem, 7vw, 3.5rem);
    line-height: 1.1;
  }

  .about-hero__buttons {
    flex-direction: column;
    align-items: stretch;
    width: 100%;
  }

  .about-hero__buttons .btn {
    width: 100%;
    justify-content: center;
  }

  .about-hero__counters-wrapper {
    margin-top: 32px;
  }

  .about-hero__counters-wrapper > div {
    gap: 24px;
    justify-content: space-between;
  }
}

</style>