<template>
  <div v-if="socialItem?.length" class="social-items">
    <ul class="social-items__list">
      <li v-for="(item, i) in socialItem" :key="i">
        <a
          :href="item.socialLink?.socialLinkUri || '#'"
          :title="item.socialLink?.socialLinkTitle || item.socialName"
          target="_blank"
          rel="noopener noreferrer"
          class="social-items__link"
        >
          <Icon :name="iconFor(item.socialLink?.socialLinkTitle || item.socialName)" />
        </a>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  socialTitle?: string
  socialItem?: {
    element?: string
    socialName?: string
    socialLink?: {
      element?: string
      socialLinkUri?: string
      socialLinkResolvableUri?: string
      content?: string
    }
  }[]
}>()

function iconFor(title?: string): string {
  const key = (title || '').toLowerCase().trim()
  switch (key) {
    case 'facebook':
    case 'facebok': // typo din backend
      return 'fa6-brands:facebook-f'
    case 'instagram':
      return 'fa6-brands:instagram'
    case 'pinterest':
      return 'fa7-brands:pinterest'
    case 'linkedin':
      return 'fa6-brands:linkedin-in'
    default:
      return 'fa6-solid:link'
  }
}
</script>

<style scoped>
.social-items {
  display: flex;
  align-items: center;
  gap: 12px;
}

.social-items__title {
  font-size: 14px;
  opacity: 0.7;
}

.social-items__list {
  display: flex;
  gap: 10px;
  list-style: none;
  padding: 0;
  margin: 0;
}

.social-items__link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  /*background: var(--color-primary, #222);
  color: #fff;*/
  text-decoration: none;
  transition: opacity 0.2s;
}

.social-items__link:hover {
  opacity: 0.8;
}
</style>