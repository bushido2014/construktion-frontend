<template>
  <Head>
    <Title>{{  title }} | Construktion </Title>
  </Head>

  <div class="node-about">
    <ParagraphAboutHeroSection
      v-if="aboutHeroSection"
      v-bind="aboutHeroSection"
    />
    <slot name="aboutMissionSection">
      <ParagraphAboutMissionSection v-if="aboutMissionSection" v-bind="aboutMissionSection" />
    </slot>
    <slot name="aboutSectionValues">
      <ParagraphAboutSectionValues v-if="aboutSectionValues" v-bind="aboutSectionValues" />
    </slot>

    <slot name="officeSection">
      <OfficeSection v-if="officeSection?.length" :items="officeSection" />
    </slot>
    <slot name="aboutTeamSection">
      <ParagraphAboutTeamSection v-if="aboutTeamSection" v-bind="aboutTeamSection" />
    </slot>
    
    <SectionContentBottom />
  </div>
</template>

<script setup lang="ts">

defineProps<{
  aboutHeroSection?: Record<string, any>
  aboutMissionSection?: Record<string, any>
  aboutSectionValues?: Record<string, any>
  officeSection?: Record<string, any>[]
  aboutTeamSection?: Record<string, any>
  title?:string
  created?: string
  uid?: any
}>()
</script>