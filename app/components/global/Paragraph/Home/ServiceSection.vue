<template>
  <section class="home-service section-large">
    <div class="container">
      <div class="home-service-section">
        <div class="home-service-section__content grid grid-2 gap-40">
            <div><h2 class="display-2 mb-32">{{ title }}</h2></div>
          
          <div class="btn-link">
        <NuxtLink
  v-if="buttonSecondary?.buttonSecondaryTitle"
  class="btn btn-secondary"
  :to="drupalHref(buttonSecondary.buttonSecondaryUri)"
>
  {{ buttonSecondary.buttonSecondaryTitle }}
</NuxtLink>
        </div>
        </div>
        <div class="home-service-section__content grid gap-40">
             <div class="home-service-section__image">
          <img 
            v-if="img && img.src" 
            :src="img.src" 
            :alt="img.alt" 
            class="about__image">
        </div>
             
<div v-if="services.length" class="home-service-section__list mt-64">
  <div v-for="(s, i) in services" :key="i" class="home-service-section__item grid gap-16">
    <NuxtLink :to="s.href" class="home-service-section__link grid gap-16">
      <div class="home-service-section__link-content flex justify-between items-start gap-16">
        <img v-if="s.icon" :src="s.icon.src" :alt="s.icon.alt" class="service-card__icon" >
        <div class="content">
          <h3 class="display-4">{{ s.title }}</h3>
          <div v-if="s.shortText" class="home-service-section__short-text" v-html="s.shortText" />
        </div>
      </div>
    </NuxtLink>
    <Icon name="fa7-solid:arrow-right" />
  </div>
</div>   
        </div>
      </div>
    </div>
<div class="home-service__bg" />
  </section>
</template>

<script setup lang="ts">

interface DrupalImageField { element?: string; content?: string }

interface ServiceItem {
  created?: string
  title?: string
  icon?: DrupalImageField
  image?: DrupalImageField
  shortText?: string[]
  fullText?: string[]
}

const props = defineProps<{
  title?: string
  image?: DrupalImageField
  buttonSecondary?: {
    buttonSecondaryUri?: string
    buttonSecondaryResolvableUri?: string
    buttonSecondaryTitle?: string
  }
  servicesArticles?: ServiceItem[]
}>()

const imgFromHtml = (htmlContent?: string) => {
  if (!htmlContent) return null

  const srcMatch = htmlContent.match(/src="([^"]*)"/)
  const altMatch = htmlContent.match(/alt="([^"]*)"/)

  return {
    src: srcMatch?.[1] ?? '',
    alt: altMatch?.[1] ?? '',
  }
}

const img = computed(() => imgFromHtml(props.image?.content))

const services = computed(() =>
  (props.servicesArticles ?? [])
    .filter((s) => s?.title)
    .map((s) => ({
      title: s.title!,
      icon: imgFromHtml(s.icon?.content),
      shortText: (s.shortText ?? []).join(''),
      href: '/services/' + slugify(s.title),
    })),
)

function slugify(s = '') {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}



</script>
<style scoped>
.home-service-section__item {
  border-bottom: 1px solid var(--neutral-300);
  grid-template-columns: 1fr auto;
}


.btn-link {
    place-self: end;
    padding-bottom: 60px;
}
.home-service-section__content {
      grid-template-columns: 1.4fr 1fr;
}
.home-service-section__image img{
    width: 100%;
    object-fit: cover;
}
 .home-service-section__list {
    display: flex;
    flex-direction: column;
    gap: 30px;
}
.home-service-section__link {
    grid-template-columns: 1fr auto;
    align-items: start;
}

.home-service-section__link h3{
  padding: 15px 0;
  transition: all 0.3s ease;
}
.home-service-section__item {
  transition: all 0.3s ease;
}

.home-service-section__item:hover{
  color: var(--neutral-500);

}
.home-service-section__item .iconify{
  width: 28px;
  height: 28px;
  transition: transform 0.3s ease;
  transform: translate(5px, -5px) rotate(-25deg);
  /* transition: all 0.3s ease;
  transform: translateX(5px) rotate(-25deg); */
}
.home-service-section__item:hover .iconify {
  /* 5px spre dreapta, -5px în sus, rotit cu -25deg */
  transform: translate(10px, -10px) rotate(-25deg);
}

.home-service {
  position: relative;
  padding-bottom: 148px;
}
.home-service__bg {
  position: absolute;
  width: 58%;
    position: absolute;
    top: 0;
    bottom: 0;
    right: 0;
  width: 50%;
  background-color: var(--color-secondary); 
  z-index: -1; 
}
@media (max-width: 992px) {

  .home-service-section__content {
      grid-template-columns: 1fr;
}

.btn-link {
    place-self: center;
    
}
.home-service-section__content h2 {
  text-align: center;
}
 }
</style>