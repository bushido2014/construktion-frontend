<template>
   <Head>
    <Title>Team | Construktion </Title>
  </Head>
  <section class="section-large">
    <div class="container">
      <div class="grid team-head gap-40 mb-48">
        <div><h1 class="display-1">Meet the team behind our work</h1></div>
        <div><p>Nunc pellentesque aliquam leo leo ipsum tellus elit et adipiscing mauris laoreet sed turpis in purus turpis in lectus amet nisl.</p></div>
      </div>

      <div v-if="members.length" class="grid grid-3 gap-40 mb-32">
        <TeamCard v-for="(m, i) in members" :key="i" :member="m" />
      </div>
    </div>
  </section>
  <SectionContentBottom />
</template>

<script setup lang="ts">
useHead({ bodyAttrs: { class: 'team-view' } })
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


//img
//const img = computed(() => imgFromHtml(props.image?.content))

function normalizeSocial(block: any) {
  if (!block) return undefined
  const src = block.props ?? block            
  const items = src.socialItem ?? []
  return {
    socialTitle: src.socialTitle,
    socialItem: Array.isArray(items) ? items : [items],
  }
}


// slugify function to create URL-friendly slugs from titles
function slugify(s = '') {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}

const members = computed(() =>
  rows
    .map((row: any) => {
      const p = row.props ?? row
      const short = row.slots?.shortText ?? p.shortText
      return {
        title: p.title,
        teamJob: p.teamJob,
        img: imgFromHtml(p.image?.content),
        shortText: Array.isArray(short) ? short.join('') : short ?? '',
        socialItemsBlock: normalizeSocial(p.socialItemsBlock ?? row.slots?.socialItemsBlock),
        href: '/team/' + slugify(p.title),
      }
    })
    .filter((m) => m.title),
)
</script>

<style scoped>
:global(.page-team .header__inner) {
  border-bottom: 1px solid var(--neutral-300);
}
.team-head {
  border-bottom: 1px solid var(--neutral-300);
  padding-block: var(--space-32);
}
.team-head { grid-template-columns: 1.95fr 1fr; }
:global(.page-team .main-header) { color: var(--color-primary); }
:global(.page-team .main-header img) { filter: brightness(0); }

@media (max-width: 992px) {
  .team-head {
    padding-block-start: var(--space-80);
    grid-template-columns: 1fr;
  }
}
</style>