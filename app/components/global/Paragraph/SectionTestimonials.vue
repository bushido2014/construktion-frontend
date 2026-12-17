<template>
  <section class="testimonials section-large">
    <div class="container">
      <div class="testimonials__grid grid grid-2 gap-32">
        <div class="testimonials__left">
          <article v-for="(c, i) in leftCards" :key="'l' + i" class="t-card">
            <img v-if="c.img" :src="c.img.src" :alt="c.img.alt" class="t-card__img" loading="lazy">
            <div v-if="c.title || c.shortDescription || c.label" class="t-card__body">
              <h3 v-if="c.title" class="display-4">{{ c.title }}</h3>
              <p v-if="c.shortDescription" class="text-300">{{ c.shortDescription }}</p>
              <div v-if="c.label" class="t-card__label">{{ c.label }}</div>
            </div>
          </article>
        </div>

        <div class="testimonials__right">
          <div class="testimonials__intro">
            <h2 class="display-2 mb-16">{{ title }}</h2>
            <p class="mb-32">{{ shortDescription }}</p>
            <NuxtLink
              v-if="buttonPrimary?.buttonPrimaryTitle"
              class="btn btn-primary"
              :to="drupalHref(buttonPrimary.buttonPrimaryUri)"
            >
              {{ buttonPrimary.buttonPrimaryTitle }}
            </NuxtLink>
          </div>

          <article v-for="(c, i) in rightCards" :key="'r' + i" class="t-card t-card--bleed">
            <img v-if="c.img" :src="c.img.src" :alt="c.img.alt" class="t-card__img" loading="lazy">
            <div v-if="c.title || c.shortDescription || c.label" class="t-card__body">
              <h3 v-if="c.title" class="display-4">{{ c.title }}</h3>
              <p v-if="c.shortDescription" class="text-300">{{ c.shortDescription }}</p>
              <div v-if="c.label" class="t-card__label">{{ c.label }}</div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
const props = defineProps<{
  element?: string
  title?: string
  shortDescription?: string
  buttonPrimary?: {
    buttonPrimaryUri?: string
    buttonPrimaryResolvableUri?: string
    buttonPrimaryTitle?: string
  }
  testimonialCard?: {
    title?: string
    shortDescription?: string
    label?: string
    image?: { content?: string }
  }[]
}>()

const cards = computed(() =>
  (props.testimonialCard ?? []).map((c) => ({
    title: c.title,
    shortDescription: c.shortDescription,
    label: c.label,
    img: imgFromHtml(c.image?.content),
  })),
)


const leftCards = computed(() => cards.value.slice(0, 2))
const rightCards = computed(() => cards.value.slice(2))
</script>
<style lang="css" scoped>
.testimonials {
  position: relative;
  isolation: isolate;
  overflow-x: clip;
}


.testimonials::before {
  content: '';
  position: absolute;
  z-index: -1;
  top: 0;
  right: 0;
  left: 28.5%;
  height: 66%;
  background: var(--color-secondary);
}

.testimonials__left,
.testimonials__right {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.testimonials__intro {
  padding: 0 0 64px 108px;
}
.testimonials__intro p { max-width: 520px; }

.t-card {
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: flex-end;
  min-height: 500px;
  overflow: hidden;
  color: var(--neutral-100);
}
.t-card__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -2;
}
/* voal închis */
.t-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: rgb(17 15 14 / 0.45);
  z-index: -1;
}
.t-card__body {
  padding: 48px;
  max-width: 520px;
}
.t-card__body h3 { color: var(--neutral-100); margin-bottom: 12px; }
.t-card__label { margin-top: 16px; }

/* cardul din dreapta iese până la marginea ecranului */
.t-card--bleed {
  margin-right: calc(-1 * (var(--gutter) + max(0px, (100vw - var(--container-max)) / 2)));
}

@media (max-width: 991px) {
  .testimonials::before { display: none; }
  .testimonials__intro { padding: 0 0 32px; }
  .t-card--bleed { margin-right: 0; }
  .t-card { min-height: 380px; }
}
</style>