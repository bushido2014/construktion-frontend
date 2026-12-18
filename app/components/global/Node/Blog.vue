<template>
  <Head>
  <Title>{{ props.metatags?.meta?.find(m => m.name === 'title')?.content || title }} | Construktion </Title>

  <Meta
    name="description"
    :content="summary || ''"
  />

  <Meta
    property="og:title"
    :content="props.metatags?.meta?.find(m => m.name === 'title')?.content || title"
  />

  <Meta
    property="og:description"
    :content="summary || ''"
  />

</Head>
  <article>
    <section class="blog-article__hero">
      <figure v-if="img" class="blog-article__img">
        <img :src="img.src" :alt="img.alt">
      </figure>

      <div class="container blog-article__inner">
        <h1 class="display-2 blog-article__title">{{ title }}</h1>

        <div class="blog-article__body">
        
         <div class="blog-article__text" v-html="shortTextHtml" />
          <div class="blog-article__meta">
           <span v-if="category">{{ category }}</span>
            <i v-if="category" class="blog-article__line" />
            <span>{{ date }}</span>
          </div>
        </div>
      </div>

      <div class="container container__scroll-wrap">
        <a href="#article" class="div__scroll" aria-label="Scroll to article">
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <path d="M24 6v34M10 27l14 14 14-14" />
          </svg>
        </a>
      </div>
    </section>

    <div id="article" class="container full-text section-large">
      <div  class="full-text" v-html="fullTextHtml" />
    </div>
  </article>
</template>

<script setup lang="ts">

const props = defineProps<{
  title?: string
  image?: { content?: string }
   blogTag?: { blogTagEntity?: { content?: string } }
  date?: string
  uid?: any
  created?: string
  summary?: string
metatags?: {
  meta?: Array<{
    name?: string
    property?: string
    content?: string
  }>
  link?: Array<{
    rel?: string
    href?: string
  }>
}
}>()

useHead(() => ({
  bodyAttrs: {
    class: 'single-blog page-single'
  },
}))

const { html } = useSlotText()


const shortTextHtml = computed(() => html('shortText'))
const fullTextHtml = computed(() => html('fullText'))
const category = computed(() => props.blogTag?.blogTagEntity?.content ?? '')
const img = computed(() => imgFromHtml(props.image?.content))

const date = computed(() => {
  if (!props.created) return ''

  return new Date(Number(props.created) * 1000)
    .toISOString()
    .slice(0, 10)
})

</script>



<style lang="css" scoped>

:global(.single-blog header) {
  background-color: transparent;
  
}
.blog-article__hero {
  position: relative;
  isolation: isolate;
  min-height: 852px;
  padding-top: 250px;
  color: var(--neutral-100);
}


.blog-article__hero::before {
  content: '';
  position: absolute;
  inset: 0 0 124px 0;
  background: var(--color-primary);
  z-index: -2;
}


.blog-article__img {
  position: absolute;
  inset: 0 auto 0 0;
  width: 51%;
  margin: 0;
  z-index: -1;
}
.blog-article__img img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.blog-article__img::after {
  content: '';
  position: absolute;
  inset: 0;
  background: rgb(17 15 14 / 0.35);
}


.blog-article__inner { position: relative; z-index: 1; }

.blog-article__title {
  margin: 0 0 48px 38%;       
  color: var(--neutral-100);
}
.blog-article__body { margin-left: 58%; max-width: 540px; }

.blog-article__text :deep(p) { margin: 0; color: var(--neutral-100); }

.blog-article__meta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 32px;
}
.blog-article__line { width: 28px; height: 1px; background: currentColor; opacity: 0.6; }


.container__scroll-wrap {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 208px;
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

.full-text {
  max-width: 720px;
  margin: 0 auto;
}


@media (max-width: 991px) {
  .blog-article__hero { min-height: 0; padding-top: 420px; padding-bottom: 80px; }
  .blog-article__hero::before { inset: 0; }
  .blog-article__img { inset: 0 0 auto 0; width: 100%; height: 360px; }
  .blog-article__title { margin-left: 0; }
  .blog-article__body { margin-left: 0; }
  .container__scroll-wrap { display: none; }
}
</style>
