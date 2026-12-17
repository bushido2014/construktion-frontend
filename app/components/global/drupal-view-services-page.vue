<template>
   <Head>
    <Title>Services | Construktion </Title>
  </Head>
  <section class="services-page">
  <div class="head__bg" />
    <div class="container"> 
     <div class="services-hero__content">
      <h1 class="display-1 mb-48">A robust set of services</h1>
      <p class="text-300">Lorem ipsum lobortis amet sit tristique quisque id nunc eu consectetur velit diam mi donec eu nunc laoreet cras vel tempor in felis.</p>
      <div class="services-hero__link flex justify-center mt-32">
       <NuxtLink to="/request-a-quote" class="btn btn-primary btn-white flex gap-12 items-center"><span>Get a quote</span> <Icon name="fa7-solid:arrow-right" /></NuxtLink>
       </div>
     </div>
     <div class="service-bg">
        <img src="/service-bg.png">
     </div>
      <div class="services-grid grid grid-3 gap-24 mb-48">
  
          <article v-for="(item, i) in items" :key="i" class="service-card">
          <NuxtLink :to="item.href" class="service-link">
            <div class="service-top__icon grid">
              <Icon name="fa7-solid:arrow-right" />
            </div>
            <div class="text-300 service-text mt-16">
              <img v-if="item.icon" :src="item.icon.src" :alt="item.icon.alt" class="service-card__icon">
              <h3 class="display-4 mb-16">{{ item.title }}</h3>
              <div class="service-text__short" v-html="item.shortText" />
            </div>
          </NuxtLink>
        </article>
      </div>

    </div>
   
  </section>
  <SectionContentBottom />
</template>


<script setup lang="ts">
defineProps<{
  title?: string
  viewId?: string
  displayId?: string
  pager?: { totalPages?: number; current?: number }
}>()

const route = useRoute()
const { fetchPage } = useDrupalCe()
const page: any = await fetchPage(route.path, { query: route.query })
const rows: any[] = unref(page)?.content?.slots?.rows ?? []



//const icon = computed(() => imgFromHtml(props.icon?.content))


// slugify function to create URL-friendly slugs from titles
function slugify(s = '') {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}

const items = rows.map((row: any) => {
  const p = row.props ?? {}
  const short = row.slots?.shortText
  return {
    title: p.title,
    icon: imgFromHtml(p.icon?.content),
    shortText: Array.isArray(short) ? short.join('') : short ?? '',
    href: '/services/' + slugify(p.title),
  }
})
</script>

<style scoped>
.head__bg {
  position: absolute;
  inset: 0 0 auto 0;
  background-color: var(--color-primary);
  z-index: 0;
  min-height: 700px;
  
}
.services-hero__content {
    margin: 30px auto;
    text-align: center;
    z-index: 1;
    position: relative;
    padding-top: 160px;
    color: var(--neutral-100);
    max-width: 750px;
    overflow: hidden;
    padding-bottom: 30px;
}
.service-bg {
    z-index: 1;
    position: relative;
    margin-bottom: 50px;
}

.service-top__icon {
  justify-self: end;
}
.service-top__icon .iconify {
    min-width: 24px;
    max-width: 24px;
    min-height: 24px;
    max-height: 24px;
    font-size: 24px;
    line-height: 1em;
    rotate: -38deg;
    transition: all .3s ease;
}
.service-card__icon { width: 48px; height: 48px; margin-bottom: 16px; }
.service-link
 { 
  color: var(--color-primary); 
      z-index: 1;
      border-top: 1px solid var(--neutral-300);
      padding-top: 20px;
      display: block;
      position: relative;
      transition: all .3s ease;
}

.service-text {
  padding-inline: 20px;
}

.service-card {
  transition: all .3s ease;
}

.service-card:hover .service-link {
  color:var(--neutral-500);
}

.service-card:hover .serice-text {
  color:var(--neutral-500);
}

.service-card:hover .service-link {
  border-top: 1px solid var(--neutral-800);
}

.service-card:hover .iconify {
  scale: 1.5;
}

</style>