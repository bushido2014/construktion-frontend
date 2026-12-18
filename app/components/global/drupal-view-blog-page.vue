<template>
   <Head>
    <Title>Blog | Construktion </Title>
  </Head>
  <section class="blog-page section-large">
    <div class="container">
      <header class="blog-head">
        <h1 class="display-1 mb-16 mt-48">News &amp; articles</h1>
        <p>Lorem ipsum dolor sit amet consectetur. Malesuada dictum consectetur in lectus sed volutpat. Fermentum sit non turpis sodales pellentesque nullam gravida.</p>
      </header>

      <div v-if="featured" class="blog-layout grid gap-40">
      
        <article class="blog-featured">
          <NuxtLink :to="featured.href">
            <img v-if="featured.img" :src="featured.img.src" :alt="featured.img.alt">
            <h3 class="display-4">{{ featured.title }}</h3>
            <div class="blog-meta">
              <span>{{ featured.category }}</span>
             <i class="blog-meta__line" />
              <!--  <span>{{ featured.date }}</span> -->
            </div>
          </NuxtLink>
        </article>

      
        <div class="blog-list grid">
          <article v-for="(it, i) in others" :key="i" class="blog-item">
            <NuxtLink :to="it.href">
              <h3 class="display-4">{{ it.title }}</h3>
              <div class="blog-meta">
                <span>{{ it.category }}</span>
                <i class="blog-meta__line" />
                <!--  <span>{{ it.date }}</span> -->
              </div>
            </NuxtLink>
          </article>
        </div>
      </div>

      <!-- <nav v-if="totalPages > 1" class="blog-pagination" aria-label="Pagination">
        <NuxtLink
          v-for="n in totalPages"
          :key="n"
          :to="{ path: route.path, query: n === 1 ? {} : { page: n - 1 } }"
          :class="{ 'is-active': n - 1 === current }"
        >
          {{ n }}
        </NuxtLink>
      </nav> -->
    </div>
  </section>
  <SectionContentBottom />
</template>

<script setup lang="ts">
useHead({ bodyAttrs: { class: 'page-blog blog-view' } })

defineProps<{
  title?: string
  viewId?: string
  displayId?: string
  pager?: { totalPages?: number; current?: number }
}>()

const route = useRoute()
const { fetchPage } = useDrupalCe()

const page = ref<any>(await fetchPage(route.path, { query: route.query }))


watch(
  () => route.query.page,
  async () => {
    page.value = await fetchPage(route.path, { query: route.query })
  },
)


const featured = computed(() => items.value[0])
const others = computed(() => items.value.slice(1))
const content = computed(() => unref(page.value)?.content)
const rows = computed<any[]>(() => content.value?.slots?.rows ?? [])
//const totalPages = computed(() => content.value?.props?.pager?.totalPages ?? 1)
//const current = computed(() => Number(route.query.page ?? 0))

function slugify(s = '') {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}


const items = computed(() =>
  rows.value
    .map((row: any) => {
      const p = row.props ?? {}
      const short = row.slots?.shortText
      return {
        title: p.title ?? '',
        //date: p.date ?? '',
        category: p.blogTag?.blogTagEntity?.content ?? '',
        img: imgFromHtml(p.image?.content),
        shortText: Array.isArray(short) ? short.join('') : short ?? '',
        href: '/blog/' + slugify(p.title),
      }
    })
    .filter((it) => it.title),
)
</script>
<style lang="css" scoped>

.blog-page { background: var(--color-secondary); }
:global(.blog-view .main-header img) { filter: brightness(0); }   
.blog-head { max-width: 720px; margin: 0 auto 80px; text-align: center; }


.blog-layout {
  grid-template-columns: 1.13fr 1fr;
  align-items: start;
}

.blog-featured a,
.blog-item a { display: block; color: inherit; text-decoration: none; }

.blog-featured img {
  display: block;
  width: 100%;
  aspect-ratio: 69 / 45;
  object-fit: cover;
  margin-bottom: 32px;
}


.blog-item {
  padding-block: 0 56px;
  margin-bottom: 56px;
  border-bottom: 1px solid var(--neutral-300);
}
.blog-item:last-child { margin-bottom: 0; }

.blog-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
  color: var(--neutral-600);
  font-size: 16px;
}
.blog-meta__line { width: 28px; height: 1px; background: var(--neutral-400); }

.blog-pagination { display: flex; justify-content: center; gap: 12px; margin-top: 64px; }
.blog-pagination a { padding: 8px 14px; color: var(--neutral-600); text-decoration: none; }
.blog-pagination a.is-active { color: var(--color-primary); border-bottom: 2px solid var(--color-primary); }

@media (max-width: 991px) {
  .blog-layout { grid-template-columns: 1fr; gap: 40px; }
}


</style>
