<template>
   <section  id="our-values"   class="about-values">
     <div class="container">
        <div class="section-title text-center">
         <h2 class="display-2 mb-48">
          {{ title }}
        </h2>
        </div>
        <div class="values-cards grid grid-3 gap-40">
            <div
                v-for="(card, index) in cardValue"
                :key="index"
                class="values-card"
            >
                <div class="values-card__icon">
                <img
                    v-if="card.icon"
                    :src="imgFromHtml(card.icon.content).src"
                    :alt="imgFromHtml(card.icon.content).alt">
                </div>
                <h3 class="values-card__title">{{ card.title }}</h3>
                <p class="values-card__description">{{ card.shortDescription }}</p>
            </div>
        </div>

     </div>
   </section>

</template>
<script setup lang="ts">
defineProps<{
    element?: string
    title?: string 
    cardValue?: {
        title?: string
        shortDescription?: string
        icon?: {
            content?: string
        }
    }[]
}>()      
</script>
<style scoped>
.about-values {
    padding-block-end: var(--space-120);
}
.values-card {
    border-bottom: 1px solid var(--neutral-300);
    text-align: center;
    padding-bottom: var(--space-32);
}
.values-card__icon img {
    margin:auto
}
.section-title {
    max-width: 600px;
    margin: auto;
}
</style>
