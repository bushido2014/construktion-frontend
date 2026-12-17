<template>
<section class="contact-office">
    <div class="container">
        <div class="contact-office-title">
             <h2 class="display-2">{{ title }}</h2>
        </div>
       <div class="grid grid-2 gap-48 contact-office__content">
        <div class="office-img">
           <figure v-if="img" class="contact-office__img">
        <img :src="img.src" :alt="img.alt">
      </figure>
        </div>
        <div class="office-card__content">
          <div  v-for="item in paragraphOfficeItem" :key="item.id" class="office-card mb-32">
           <h3 class="display-3 mb-16">{{ item.title }}</h3> 
           <p class="mb-16">{{ item.shortDescription }}</p>
           <div class="grid grid-2 gap-32">
           <div>
            <div class="label mb-8">Email Adress</div>
            <a :href="`mailto:${item.email}`">{{ item.email }}</a>
        </div>
           <div> <div class="label mb-8">Phone Number</div>
            <a :href="`tel:${item.phone}`">{{ item.phone }}</a>
           </div>
           </div>
          </div>
        </div>
        </div>
  </div> 
<div  class="section-bg-office"></div>    
</section>
</template>
<script setup lang="ts">
const props =  defineProps<{
    title?: string
    image?: { content?: string }
    paragraphOfficeItem?: { 
        id: string 
        title: string 
        email: string
        phone: string
        shortDescription: string 
    }[]
}>()
const img = computed(() => imgFromHtml(props.image?.content))
</script>

<style lang="css" scoped>
.contact-office {
    position: relative;
    margin-block: var(--space-120);
    padding-block-end: var(--space-96);
}
.section-bg-office {
    z-index: -1;
    background-color: var(--color-secondary);
    width: 58%;
    position: absolute;
    top: 0;
    bottom: 0;
    right: 0;
}
.contact-office-title {
    padding-bottom: var(--space-80);
    max-width: 440px;
}
.office-card .label{
    color: var(--neutral-400);
}
.office-card__content {
    padding-block-start: var(--space-80);
}
@media (max-width: 768px) {
    .section-bg-office {
        display: none;
    }
    .contact-office-title {
        max-width: 100%;
        text-align: center;
    }
}
</style>