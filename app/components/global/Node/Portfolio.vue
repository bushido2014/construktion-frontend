<template>
   <Head>
    <Title>{{  title }} | Construktion </Title>
  </Head>
  <article>
    <section class="portfolio-hero">
      <figure v-if="img" class="portfolio-hero__img">
        <img :src="img.src" :alt="img.alt">
      </figure>

      <div class="container portfolio-hero__inner">
        <h2 class="display-2 mb-32">{{ title }}</h2>

        <div class="portfolio-hero__text" v-html="shortTextHtml" />
           
        <dl class="portfolio-hero__meta">
          <div>
            <dt>Date</dt>
            <dd>{{ date }}</dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>{{ location }}</dd>
          </div>
          <div>
            <dt>Service</dt>
            <dd>{{ service?.serviceEntity?.content }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <div class="container  section-large">
        <div class="full-text" v-html="fullTextHtml" />
    </div>
   
  </article>
</template>
<script setup lang="ts">
useHead({
  bodyAttrs: { class: 'page-single-portfolio' },
})

const props = defineProps<{
  title?: string
  date?: string
  location?: string
  image?: { content?: string }
  service?: { serviceEntity?: { content?: string } }
  portfolioSingleLink?: any
  uid?: any
  created?: string
}>()

const { html } = useSlotText()

const shortTextHtml = computed(() => html('shortText'))
const fullTextHtml = computed(() => html('fullText'))

const img = computed(() => imgFromHtml(props.image?.content))


</script>
<style scoped>

.portfolio-hero {
  position: relative;
  isolation: isolate;
  min-height: 850px;
  padding-block: 220px 160px; 
  color: var(--neutral-100);
}


.portfolio-hero::before {
  content: '';
  position: absolute;
  inset: 0 49% 124px 0;
  background: var(--color-primary);
  z-index: -2;
}


.portfolio-hero__img {
  position: absolute;
  inset: 0 0 0 51%;
  margin: 0;
  z-index: -1;
}
.portfolio-hero__img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.portfolio-hero__img::after {
  content: '';
  position: absolute;
  inset: 0;
  background: rgb(17 15 14 / 0.25);
}

.portfolio-hero__inner h1 {
  color: var(--neutral-100);
  margin: 0 0 24px;

}
.portfolio-hero__text {
  max-width: 520px;
  color: var(--neutral-100);
}
.full-text {
    max-width: 720px;
    margin-inline: auto;
}
.portfolio-hero__meta {
  display: flex;
  gap: 56px;
  max-width: 540px;
  margin: 48px 0 0;
  padding-top: 32px;
  border-top: 1px solid rgb(255 255 255 / 0.12);
}
.portfolio-hero__meta dt { color: var(--neutral-300); font-size: 16px; }
.portfolio-hero__meta dd { margin: 8px 0 0; font-size: 18px; }

@media (max-width: 992px) {
  .portfolio-hero { min-height: 0; padding-block: 140px 0; }
  .portfolio-hero::before { inset: 0; }
  .portfolio-hero__img {
    position: relative;
    inset: auto;
    margin-top: 48px;
    height: 360px;
  }
  .portfolio-hero__meta { 
    flex-wrap: wrap; 
    gap: 32px; 
    max-width: 100%; 
    justify-content:center;
    padding-bottom: var(--space-24)
  }

  .portfolio-hero__text {
    max-width: 100%;
  }
  .portfolio-hero__inner h2 {
    padding-top: var(--space-24);
  }
}



</style>