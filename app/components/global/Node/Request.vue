<template>
     <Head>
    <Title>Team | Construktion </Title>
  </Head>
    <section class="request">
        <div class="container">
            <div class="header-request flex justify-center">
              
           <NuxtLink to="/" class="header-request__link"><img src="/logo-request.png" alt="logo"></NuxtLink>
              
            </div>
            <div class="request-content grid section-large items-center gap-32">
                <div class="request-content__title">
                   <h1 class="display-1"> {{ title }}</h1>
                </div>
              
                  <div v-if="shortTextHtml" class="request-content__text" v-html="shortTextHtml" />
            </div>
            <div class="request-contact grid gap-32">
                <div class="request-contact__img">
                     <img
  v-if="requestImg"
  :src="requestImg.src"
  :alt="requestImg.alt"
  loading="lazy">
                </div>
                 <div class="request-contact__form">
                    <div v-for="(html, i) in forms" :key="i" class="page-form" v-html="html" />
                 </div>
            </div>
        </div>
        <div class="request-bg-bottom"></div>
    </section>
    <section class="request-footer section-small">
      <div class="container">
         <div class="flex justify-between">
           <NuxtLink to="/" class="footer-request__link"><img src="/logo-footer.png" alt="logo"></NuxtLink>
          <div><span>Copyright © Construktion X | Designed by</span> <NuxtLink to="https://brixtemplates.com/" class="footer-request__link">BRIX Templates</NuxtLink></div>
         </div>
      </div>
    </section>
</template>

<script setup lang="ts">
setPageLayout('request')
useHead({ bodyAttrs: { class: 'page-request' } })

const props = defineProps<{
  title?: string
  created?: string
  image?: { content?: string }
  shortText?: string[]
}>()

const shortTextHtml = computed(() => props.shortText?.join('') || '')

const requestImg = computed(() => imgFromHtml(props.image?.content))

const forms = await useWebformBlocks()
</script>
<style scoped>
.request {
   background-color: var(--color-primary);
   color: var(--neutral-100);
   min-height: 100vh;
   position: relative;
   overflow: hidden;
   z-index: 1;
}
.header-request {
    padding-block: 35px;
} 
.request-content {
    grid-template-columns: 1.4fr 1fr;
}


.request-contact {
    grid-template-columns: 1fr 1fr;
}
.request-text {
    max-width: 450px;
    justify-self: end;
}


.request-bg-bottom {
    position: absolute;
    height: 100px;
    background-color: var(--neutral-100);
    position: absolute;
    bottom: -1px;
    left: 0;
    right: 0;
    z-index: -2;
}
@media (max-width: 992px) {
    .request-content,.request-contact {
        grid-template-columns: 1fr;
}

    }

</style>