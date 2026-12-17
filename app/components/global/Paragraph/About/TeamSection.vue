<template>
    <section class="about-team section-large">
        <div class="container">
            <div class="grid about-team__heading mb-48">
                <div class="about-team__title"><h2 class="display-2">{{ title }}</h2></div>
                <div class="about-team__link">
                    <NuxtLink
            v-if="buttonSecondary?.buttonSecondaryTitle"
            class="btn btn-secondary btn"
            :to="drupalHref(buttonSecondary.buttonSecondaryUri)"
          >
            {{ buttonSecondary.buttonSecondaryTitle }}
          </NuxtLink>
                </div>
              </div>

<div v-if="members.length" class="about-team__content grid grid-3 gap-40 mb-32">
  <TeamCard v-for="(m, i) in members" :key="i" :member="m" />
</div>

     <div class="about-team-bottom grid gap-40">
     <TeamCard v-if="alone" :member="alone" class="team-allone" />
        <slot name="aboutContact">
          <ParagraphAboutContact v-if="aboutContact" v-bind="aboutContact" />
        </slot>
</div>          

        </div>
    </section>
</template>
<script setup lang="ts">

interface TeamAllone {
  element?: string
  teamAlloneTargetId?: string
  teamAlloneEntity?: TeamEntity
}

interface TeamEntity {
  element?: string
  href?: string
  type?: string
  content?: string
}

interface TeamItem {
  element?: string
  targetId?: string
  entity?: TeamEntity
}

interface TeamAllone {
  title?: string
  teamJob?: string
  shortText?: string
  emailAddress?: string
  image?: { element?: string; content?: string }
}

const props = defineProps<{
   aboutContact?: Record<string, any>
   socialItemsBlock?: Record<string, any>
   teamAllone?: TeamAllone
    team?: any[]
  title?: string
  buttonSecondary?: {
    element?: string
    buttonSecondaryUri?: string
    buttonSecondaryResolvableUri?: string
    buttonSecondaryTitle?: string
    content?: string
     
  }
  team?: TeamItem[]
}>()


function slugify(s = '') {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}


function toMember(m: any) {
  return {
    title: m.title,
    teamJob: m.teamJob,
    img: imgFromHtml(m.image?.content),
    shortText: Array.isArray(m.shortText) ? m.shortText.join('') : m.shortText ?? '',
    socialItemsBlock: m.socialItemsBlock,
    href: '/team/' + slugify(m.title),
  }
}

const members = computed(() =>
  (props.team ?? []).filter((m: any) => m?.title).map(toMember),
)

const alone = computed(() =>
  props.teamAllone?.title ? toMember(props.teamAllone) : null,
)


</script>
<style scoped>
.about-team__title {
    max-width:640px;
}
.about-team__heading {
   grid-template-columns: 1fr auto; 
}
.about-team-bottom {
  grid-template-columns: 1fr 2.07fr;
}
.team-card,.team-allone {
  padding-bottom: 20px;
  border-bottom: 1px solid var(--neutral-300);
}
.team-allone__img {
  overflow: hidden;
}
.team-allone__img img {
  transition: transform 0.3s ease;
}
.team-allone__img:hover img{
transform: scale(1.05);
}
@media (max-width: 1042px) {
.about-team__heading,.about-team-bottom {
  grid-template-columns: 1fr;
}
.about-team__heading {
  text-align: center;
}
.about-team__link {
  padding-block: var(--space-40);
}
.about-team__title {
  text-align: center;
  max-width: 100%;
}

}
</style>