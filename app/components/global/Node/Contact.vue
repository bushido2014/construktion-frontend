<template>
   <Head>
    <Title>{{  title }} | Construktion </Title>
  </Head>
  <div class="node-contact">
    <slot name="contactUs">
      <ParagraphContactUs v-if="contactUs?.element" v-bind="contactUs" />
    </slot>

    <slot name="contactOffice">
      <ParagraphContactOffice v-if="contactOffice?.element" v-bind="contactOffice" />
    </slot>

    <slot name="contactQuestions">
      <ParagraphContactQuestions v-if="contactQuestions?.element" v-bind="contactQuestions" />
    </slot>

    <SectionContentBottom />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  uid?: any
  title?: string
  created?: string
  contactUs?: Record<string, any>
  contactOffice?: Record<string, any>
  contactQuestions?: Record<string, any>
}>()
</script>