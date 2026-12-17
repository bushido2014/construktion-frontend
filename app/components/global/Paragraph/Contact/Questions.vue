<template>
    <section class="questions">
       <div class="container">
        <div class="questions__title mb-48">
             <h2 class="display-2 mb-16">{{ title }}</h2>
             <p>{{ shortDescription }}</p>
        </div>
        <div class="questions__content">
            <div class="questions__items">
                <div  v-for="item in contactQuestionsItem" :key="item.id" class="questions__item">
                 <div class="grid grid-2 gap-32">
                    <div class="flex gap-16">
                        <div class="label mb-8">{{ item.label }}</div>
                        <div class="item-title">
                            <h3 class="display-4">{{ item.title }}</h3>
                        </div>
                    
                    </div>
                    <div>
                        <p>{{ item.shortDescription }}</p>
                    </div>
                    
                </div>  
                </div>
            </div>
        </div>
       </div>
    </section>
</template>
<script setup lang="ts">
defineProps<{
    title?: string
    shortDescription?: string
    contactQuestionsItem?: { 
        id: string 
        title: string 
        label: string
        shortDescription: string 
    }[]
}>()
</script>
<style lang="css" scoped>
.questions__title {
    text-align: center;
    max-width: 700px;
    margin-inline: auto;
}
.questions__item {
    padding: var(--space-32);
    border-bottom: 1px solid var(--neutral-300);
}
.item-title {
    max-width: 400px;
    
}
.label {
    color: var(--neutral-400);
    font-weight: 500;
}
</style>