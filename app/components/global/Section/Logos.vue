<template>
	<section class="section-logos section-small">
      <div class="container">
        <div class="logos-inner flex gap-32 flex-wrap">
        <div v-for="(item, index) in items" :key="index" class="logos-item">
          <img :src="item" alt="logos">
        </div>
      </div>
      </div>
	</section>
</template>

<script setup lang="ts">
const items = [
  'logos/logo1.svg',
  'logos/logo2.svg',
  'logos/logo3.svg',
  'logos/logo4.svg',
  'logos/logo5.svg',
 
];
</script>

<style scoped>
.section-logos {
  background-color: var(--color-primary);
  color: var(--neutral-100);
}

</style>
