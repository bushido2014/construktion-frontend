
<template>
  <div>
    <NavigationMain />
    <main>
      <slot />
    </main>
    <FooterMain />

    <Transition name="back-to-top">
      <button
        v-if="showBackToTop"
        class="back-to-top"
        type="button"
        aria-label="Back to top"
        @click="scrollToTop"
      >
        <Icon name="fa7-solid:arrow-up" />
      </button>
    </Transition>
  </div>
</template>

<script setup lang="ts">
const showBackToTop = ref(false)

const updateBackToTopVisibility = () => {
  showBackToTop.value = window.scrollY > 400
}

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

onMounted(() => {
  updateBackToTopVisibility()
  window.addEventListener('scroll', updateBackToTopVisibility, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateBackToTopVisibility)
})
</script>

<style scoped>
.back-to-top {
  position: fixed;
  right: 30px;
  bottom: 70px;
  z-index: 99;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 50px;
  border: 1px solid var(--neutral-400);
  border-radius: 50%;
  background-color: var(--color-primary);
  color: var(--neutral-100);
  cursor: pointer;
  transition: all 0.3s ease;
}

.back-to-top:hover {
  background-color: transparent;
  color: var(--neutral-600);
  border: 1px solid var(--neutral-300);
}

.back-to-top-enter-active,
.back-to-top-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.back-to-top-enter-from,
.back-to-top-leave-to {
  opacity: 0;
  transform: translateY(15px);
}

@media (max-width: 768px) {
  .back-to-top {
    right: 20px;
    bottom: 20px;
    width: 44px;
    height: 44px;
  }
}
</style>
