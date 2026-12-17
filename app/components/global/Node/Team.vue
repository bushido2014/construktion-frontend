<template>
   <Head>
    <Title>{{  title }} | Construktion </Title>
  </Head>
  <article>
    <section class="hero-team section-large">
        <div class="container">
        <div class="grid hero-wrapp gap-32">
            <div>
                <figure v-if="img" class="hero-team__img">
                  <img :src="img.src" :alt="img.alt">
                </figure>
            </div>
            <div class="mt-24 hero-team__info">
                <h2 class="display-1 mb-24">{{ title }}</h2>
                <div class="short-text mb-24" v-html="shortText" />
                <div class="team-email mb-48">
                    <div class="team-email__Label">Email</div>
                   <div>{{ emailAddress }}</div> 
                </div>
                <div class="flex justify-between hero-team__socials">

                    <div class="team-social-title">Follow me on</div>
                    <div class="team-social">
                    <slot name="socialItemsBlock" />
                    </div>
                </div>
            </div>
        </div>
        </div>
    </section>
    <section class="team-content section-small">
        <div class="container">
            <div class="mb-24 team-about">
              <div class="text-about" v-html="textAbout" />
            </div>
            <div class="team-experience" v-html="textExperience" />
        </div>
    </section>
  </article>

</template>

<script setup lang="ts">
useHead({
  bodyAttrs: { class: 'page-single-team' },
})

const props = defineProps<{
  uid?: string
  title?: string
  created?: string
  emailAddress?: string
  image?: { content?: string }
  socialItemsBlock?: Record<string, any>
}>()

const { html } = useSlotText()

const shortText = computed(() => html('shortText'))
const textAbout = computed(() => html('textAbout'))
const textExperience = computed(() => html('textExperience'))

//const social = computed(() => normalizeSocial(props.socialItemsBlock))

const img = computed(() => imgFromHtml(props.image?.content))
</script>

<style scoped>

.hero-team {
  position: relative;
  isolation: isolate;
  background: #111;
  color: #fff;
  padding: 190px 0 0;
}

.hero-wrapp {
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  align-items: start;
  gap: clamp(48px, 9vw, 132px);
}

/* Image */
.hero-team__img {
  position: relative;
  z-index: 2;
  width: 100%;
  margin: 0 0 -96px;
}

.hero-team__img img {
  display: block;
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
}

/* Content */
.hero-wrapp > div:last-child {
  margin-top: 0;
}

.hero-team h2 {
  margin-bottom: 24px;
}

.team-email {
  padding-bottom: 36px;
  border-bottom: 1px solid rgb(255 255 255 / 15%);
}

.team-social-title,
.team-email__Label {
  color: rgb(255 255 255 / 75%);
}

/* Content below hero */
.team-content {
  max-width: none;
  margin: 0;
  padding: 150px 0 100px;
  background: #fff;
  color: #111;
}

.team-content .container {
  max-width: 760px;
  margin-inline: auto;
}

/* Responsive */
@media (max-width: 992px) {
  .hero-team {
    padding-top: 100px;
  }

  .hero-wrapp {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .hero-team__socials {
    padding-bottom: var(--space-32);
  } 
  /* .hero-team__info {
    padding-top: var(--space-48);
  } */
.hero-wrapp > div:last-child {
  margin-top: initial;
  padding-top: var(--space-48);
}
  .hero-team__img {
    margin-bottom: -60px;
  }

  .team-content {
    padding-top: 110px;
  }
}

@media (max-width: 640px) {
  .hero-team {
    padding-top: 60px;
  }


  .hero-team__img {
    margin-bottom: 0;
  }

  .team-content {
    padding-top: 70px;
  }
}



</style>
