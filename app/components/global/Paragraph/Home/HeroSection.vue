<template>
  <section class="hero" :style="{ backgroundImage: 'url(/hero-bg.jpg)' }">
    <div class="container hero__inner">
      <div class="hero__content">
       <div class="hero__content-top flex">
        <div class="hero__title"><h1 class="display-1">{{ title }}</h1></div>
        <div class="hero__description">
       
          <div class="mb-24" v-html="descriptionHtml" />
         <div class="hero__buttons flex gap-24">
             <NuxtLink
          v-if="buttonPrimaryWhiteIcon"
          class="btn btn-primary btn-white flex gap-12 items-center"
          :to="drupalHref(buttonPrimaryWhiteIcon.buttonPrimaryWhiteIconUri)"
        >
         <span> {{ buttonPrimaryWhiteIcon.buttonPrimaryWhiteIconTitle }}</span>
          <Icon name="fa7-solid:arrow-right" />
        </NuxtLink>

          <NuxtLink
          v-if="buttonSecondaryWhite"
          class="btn btn-secondary btn-transparent"
          :to="drupalHref(buttonSecondaryWhite.buttonSecondaryWhiteUri)"
         >
          {{ buttonSecondaryWhite.buttonSecondaryWhiteTitle }}
          </NuxtLink>
          </div>
        </div>
        
        

       </div>
     
      </div>
      <div class="hero__content-bottom flex justify-between" >
           <div v-if="counter?.length" class="hero__counters flex gap-24">
        <div v-for="(item, i) in counter" :key="i">
          <div class="display-1 mb-16">{{ item.counterLabel }}</div>
          <div class="text-300">{{ item.counterText }}</div>
        </div>
       </div>

       <div class="hero__content-bottom--circle">
    
     <a href="#about" class="div__scroll"  aria-label="Scroll to next section">
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <path d="M24 6v34M10 27l14 14 14-14" />
          </svg>
        </a>
    </div>

       </div>
     
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{
  title?: string;
  description?: string | string[];
  buttonPrimaryWhiteIcon?: { buttonPrimaryWhiteIconUri?: string; buttonPrimaryWhiteIconTitle?: string };
  buttonSecondaryWhite?: { buttonSecondaryWhiteUri?: string; buttonSecondaryWhiteTitle?: string };
  counter?: { counterLabel?: string; counterText?: string }[];
}>()




const descriptionHtml = computed(() =>
  Array.isArray(props.description)
    ? props.description.join('')
    : props.description ?? ''
)

</script>
<style scoped>
.hero {
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  color: var(--neutral-100);
  padding-bottom: var(--section-padding);
}

.hero__inner {
  padding-top: 180px;
}
.hero__content-top {
 margin-bottom: 150px;
}
.container__scroll-wrap {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 108px;
  z-index: 1;
}
.div__scroll {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 130px;
  height: 130px;
  border: 1px solid var(--neutral-100);
  border-radius: 50%;
  color: var(--neutral-100);
  transition: background-color 0.3s ease, color 0.3s ease;
}
.div__scroll:hover { background: var(--neutral-100); color: var(--color-primary); }
.btn-white .iconify {
  width: 22px;
  height: 22px;
}
.hero__title {
width: 65%;
}
.hero__description {
 width: 35%;
}
.hero__buttons {
  flex-wrap: wrap;
}




@media (max-width: 992px) { 

.hero__content-top {
  flex-direction: column;
  gap:var(--space-40);
}
.hero__description {
  width: 100%;
}

}
@media (max-width: 872px) { 
.hero__content-bottom {
  flex-direction: column;
   gap:var(--space-40);
   justify-content: center;
   text-align: center;
}
.hero__counters {
  justify-content: center;
  flex-wrap: wrap;
}
}

</style>