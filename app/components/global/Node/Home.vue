<template>
   <Head>
    <Title>{{  title }} | Construktion </Title>
  </Head>
  <div class="node-home">
    <slot name="homeHeroSection" />
     <SectionLogos />
    <slot name="sectionHomeAbout" />
    <slot name="homeServiceSection" />
    <slot name="sectionCta" />
    <slot name="homeSectionProcess" />
    <slot name="sectionTestimonials" />
    <SectionContentBottom />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  uid?: string;
  title?: string;
  created?: string;
}>()
</script>
<style scoped lang="css">
.node-home {
position: relative;
}
</style>