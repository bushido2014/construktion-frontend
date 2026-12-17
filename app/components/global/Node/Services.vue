<template>
   <Head>
    <Title>{{  title }} | Construktion </Title>
  </Head>
  <section class="service-article">
    <div class="article-columns">

      <!-- Left column -->
      <div class="article-content">

        <div class="service-text">
          <img
            v-if="iconImg"
            :src="iconImg.src"
            :alt="iconImg.alt"
            class="service-card__icon"
          >

          <h2 class="display-1">
            {{ title }}
          </h2>

          <div v-if="shortText" class="short-text">
            <div v-html="shortText" />
          </div>
        </div>

        <img
          v-if="big"
          :src="big.src"
          :alt="big.alt"
          class="about-service__big"
          loading="lazy"
        >

      </div>

      <!-- Right column -->
      <div class="service-form">
        
        <div v-for="(html, i) in forms" :key="i" class="page-form" v-html="html" />
      </div>

    </div>
  </section>

  <section class="section-large">
    <div class="container">
      <div class="service-content">
        <div v-if="fullText" v-html="fullText" />
      </div>
    </div>
  </section>
   <SectionContentBottom />
</template>

<script setup lang="ts">
useHead({
  bodyAttrs: { class: 'page-single' },
})

const props = defineProps<{
  title?: string
  icon?: { content?: string }
  image?: { content?: string }
  uid?: any
  created?: string
}>()

const { html } = useSlotText()

const shortText = computed(() => html('shortText'))
const fullText = computed(() => html('fullText'))


const big = computed(() => imgFromHtml(props.image?.content))
const iconImg = computed(() => imgFromHtml(props.icon?.content))


const forms = await useWebformBlocks()

</script>

<style scoped>
:global(.page-single header) {
  background-color: var(--color-primary);
  color: var(--neutral-100);
}

.service-article {
  background-color: var(--color-primary);
  color: var(--neutral-100);
}

.article-columns {
  display: grid;
  grid-template-columns: 58.5% 41.5%;
  align-items: stretch;
}

/* LEFT */

.article-content {
  min-width: 0;
}

.service-text {
  max-width: 900px;
  padding: 140px 40px 48px
    max(40px, calc((100vw - 1320px) / 2));
}

.service-card__icon {
  width: 48px;
  height: 48px;
  margin-bottom: 24px;
  filter: brightness(0) invert(1);
}

.display-1 {
  margin-bottom: 24px;
}

.short-text {
  max-width: 780px;
}

.about-service__big {
  display: block;
  width: 100%;
  height: auto;
  object-fit: cover;
}


/* RIGHT / FORM */

.service-form {
  padding: 140px max(40px, calc((100vw - 1320px) / 2)) 80px 80px;
  max-width: 600px;
  color: var(--neutral-100);
  margin-top:70px;
}


/* Drupal form content */

.service-form :deep(.form-item__label) {
  display: none;
}


.service-form :deep(h2),
.service-form :deep(h3) {
  color: var(--neutral-100);
  margin-bottom: 20px;
}

 .service-form :deep(.btn-white) {
  margin-top: 50px;
} 


/* FULL TEXT */

.service-content {
  max-width: 800px;
  margin: 0 auto;
}

/* Responsive */

@media (max-width: 900px) {
  .article-columns {
    grid-template-columns: 1fr;
  }

  .service-text {
    padding: 140px 24px 40px;
  }

  .service-form {
    max-width: none;
    padding: 60px 24px 80px;
  }
}
</style>