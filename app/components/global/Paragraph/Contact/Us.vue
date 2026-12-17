<template>
  <section class="contact-us section-large">
    <div class="container">
        <div class="grid grid-2 gap-32 contact-us__intro">
      <h1 class="display-1 mb-24">{{ title }}</h1>
      <p class="mb-32">{{ shortDescription }}</p>
       </div>

     <div class="grid grid-2 gap-32 contact-us__content">
        
        <div class="contact-us__details">
            <h3 class="display-4 mb-16">{{ detailsTitle }}</h3>
             <div v-html="detailsHtml" />
            <div class="contact-us__list grid grid-2 gap-16 mt-32">
            <div>
                <div class="label mb-8">Email Adress</div>
                <a :href="`mailto:${email}`">{{ email }}</a>
            </div>
           <div>
                <div class="label mb-8">Phone Number</div>
                <a :href="`tel:${phoneHref}`">{{ phone }}</a>
            </div>
              </div>
         </div>
           <div>
            <div v-for="(html, i) in forms" :key="i" class="page-form" v-html="html" />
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
  email?: string
  phone?: string
  detailsTitle?: string
  detailsText?: string | string[]
}>()

const phoneHref = computed(() => (props.phone ?? '').replace(/[^\d+]/g, ''))
const detailsHtml = computed(() =>
  Array.isArray(props.detailsText) ? props.detailsText.join('') : props.detailsText ?? '',
)

const forms = await useWebformBlocks()
</script>
<style lang="css" scoped>
.contact-us {
   background-color: var(--color-primary);
   color: var(--neutral-100);
  min-height: 100vh;
}
.label {
    color: var(--neutral-300);
}
.contact-us__intro {
    padding-block: var(--space-80);
    border-bottom: 1px solid #fff3;
}
.contact-us__content {
    padding-block: var(--space-80);
}

</style>