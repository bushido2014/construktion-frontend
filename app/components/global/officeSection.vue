<template>
  <section class="office-section section-small">
    <div class="container">
      <div class="office-section__wrapper">

        <ClientOnly>
          <swiper-container
            ref="containerRef"
            :init="false"
          >
            <swiper-slide
              v-for="(item, index) in parsedItems"
              :key="index"
            >
              <ParagraphOfficeCard v-bind="item" />
            </swiper-slide>
          </swiper-container>
        </ClientOnly>

        <div class="office-section__navigation">
          <button class="btn-swiper btn btn-secondary" @click="swiper.prev()">
          <div class="icon"> <Icon name="fa7-solid:arrow-left" /></div>
          </button>

          <button class="btn-swiper btn btn-secondary" @click="swiper.next()">
      
           <div class="icon"><Icon name="fa7-solid:arrow-right" /></div> 
          </button>
        </div>

      </div>
    </div>
    <div class="section-bg-office"/>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{
  items?: {
    element?: string
    emailAddress?: string
    label?: string
    shortDescription?: string
    title?: string
    image?: { element?: string; content?: string }
  }[]
}>()


const parsedItems = computed(() =>
  (props.items ?? []).map((item) => ({
    title: item.title ?? '',
    label: item.label ?? '',
    emailAddress: item.emailAddress ?? '',
    shortDescription: item.shortDescription ?? '',
    image: imgFromHtml(item.image?.content),
  }))
)

const containerRef = ref(null)

const swiper = useSwiper(containerRef, {
  effect: 'fade',
  loop: true,
  fadeEffect: {
    crossFade: true,
  },
  slidesPerView: 1,
  speed: 600,
})
</script>
<style scoped>
.office-section {
  position: relative;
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
.office-section__wrapper {
  position: relative;
}

.office-swiper {
  width: 100%;
}

.office-section__navigation {
  display: flex;
  justify-content: flex-end;
  gap: 116px;
  padding-right: 130px;
      position: absolute;
    left: auto;
    right: 20px;
    bottom: 70px;
    z-index: 1;
}

.office-section__button {
  width: 64px;
  height: 64px;
  border: 1px solid #d9d9d9;
  border-radius: 50%;
  background: transparent;
  font-size: 28px;
  line-height: 1;
  cursor: pointer;
}

.office-section__button--next {
  background: #111;
  color: #fff;
  border-color: #111;
}
.btn-swiper {
  width: 80px;
  min-width: 80px;
  height: 80px;
  min-height: 80px;
  padding: 0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.3s ease;
}





/* Icon */
.btn-swiper .icon {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
}

@media (max-width: 1042px) {
  .section-bg-office {
    display: none;
  }
}
@media(max-width:992px) {
  .office-section__navigation {
    padding-right: initial;
  }
}
</style>