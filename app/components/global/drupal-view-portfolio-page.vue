<template>
   <Head>
    <Title>Portfolio | Construktion </Title>
  </Head>
  <section class="section-large section-bg">
    <div class="container">
      <div class="grid portfolio-head gap-40">
        <div><h1 class="display-1">Take a look at our recent projects</h1></div>
        <div><p>Nunc pellentesque aliquam leo leo ipsum tellus elit et adipiscing mauris laoreet sed turpis in purus turpis in lectus amet nisl.</p></div>
      </div>
    </div>
  </section>

  <section class="section-large">
    <div class="container">
      <article v-for="item in items" :key="item.href" class="portfolio-card">
        <NuxtLink :to="item.href" class="portfolio-link">
          <div class="image-portfolio">
            <img v-if="item.img" :src="item.img.src" :alt="item.img.alt" class="service-card__img">
          </div>
          <div class="portfolio-content grid mt-16 items-center">
            <div class="portfolio-title">
              <h3 class="display-3 mb-16">{{ item.title }}</h3>
            </div>
            <div class="portfolio-info grid grid-3">
              <div>
                <div class="text-200 mb-16">Date</div>
                {{ item.date }}
              </div>
              <div>
                 <div class="text-600 mb-16">Location</div>
                {{ item.location }}
              </div>
              <div>
                 <div class="text-600 mb-16">Service</div>
                {{ item.category }}
              </div>
            </div>
          </div>
        </NuxtLink>
      </article>
    </div>
  </section>
   <SectionContentBottom />
</template>

<script setup lang="ts">
const route = useRoute()
const { fetchPage } = useDrupalCe()

const page: any = await fetchPage(route.path, { query: route.query })
const rows: any[] = unref(page)?.content?.slots?.rows ?? []

//const img = computed(() => imgFromHtml(props.image?.content))

// slugify function to create URL-friendly slugs from titles
function slugify(s = '') {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}

const items = computed(() =>
  rows.map((row: any) => {
    const p = row.props ?? {}
    return {
      title: p.title ?? '',
      date: p.date ?? '',
      location: p.location ?? '',
      category: p.service?.serviceEntity?.content ?? '',
      img: imgFromHtml(p.image?.content),
      href: '/portfolio/' + slugify(p.title),
    }
  }),
)
</script>
<style scoped>
.portfolio-card {
  padding-bottom: 40px;
  margin-bottom: 30px;
  border-bottom: 1px solid var(--neutral-300);
}
.portfolio-head {
    grid-template-columns: 1.75fr 1fr;
   padding-top: 70px;
}
.section-bg {
  background-color: var(--color-primary);
  color: var(--neutral-100);
}

.image-portfolio img{
    width: 100%;
    object-fit: cover;
    height: 280px;
    transition: transform 0.3s ease; 
}
.portfolio-content {
    grid-column-gap: 48px;
    grid-template-columns: 1fr 1.25fr;
}
.portfolio-title {
  max-width: 450px;
}

.image-portfolio {
  overflow: hidden;
}

.image-portfolio:hover img{
  transform: scale(1.05);
}
@media (max-width: 992px) {
  .portfolio-head,.portfolio-content {
    grid-template-columns: 1fr;
  }
}
</style>