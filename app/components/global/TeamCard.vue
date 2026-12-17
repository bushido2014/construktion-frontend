<template>
  <article class="team-card">
    <NuxtLink :to="member.href" class="card-img mb-16">
      <img
        v-if="member.img"
        :src="member.img.src"
        :alt="member.img.alt || member.title"
        class="team-card__image"
        loading="lazy">
    </NuxtLink>

    <h3 class="display-3 mb-16">
      <NuxtLink :to="member.href">{{ member.title }}</NuxtLink>
    </h3>

    <div class="social-blocks flex justify-between mb-16">
      <div class="card-job">{{ member.teamJob }}</div>
      <ParagraphSocialItemsBlock
        v-if="member.socialItemsBlock"
        v-bind="member.socialItemsBlock"
        class="team-card__social"
      />
    </div>

    <div class="card-text" v-html="member.shortText" />
  </article>
</template>

<script setup lang="ts">
defineProps<{
  member: {
    title?: string
    teamJob?: string
    href: string
    shortText?: string
    img?: { src: string; alt: string } | null
    socialItemsBlock?: Record<string, any>
  }
}>()
</script>

<style scoped>
.team-card { padding-bottom: 20px; border-bottom: 1px solid var(--neutral-300); }
.card-img { display: block; overflow: hidden; }
.card-img img { transition: transform 0.3s ease; width: 100%; height: auto; }
.card-img:hover img { transform: scale(1.05); }
.team-card a { color: inherit; text-decoration: none; }

</style>