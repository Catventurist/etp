<script setup lang="ts">
import { withLeadingSlash } from 'ufo'
import type { PageLink } from '@nuxt/ui'
import type { Collections, ContentEnCollectionItem, ContentFiCollectionItem, ContentNavigationItem } from '@nuxt/content'

const route = useRoute()
const { locale } = useI18n()
const slug = computed(() => Array.isArray(route.params.slug) ? withLeadingSlash(String(route.params.slug.join('/'))) : withLeadingSlash(String(route.params.slug)))

const { data: page } = await useAsyncData('page-' + slug.value, async () => {
  const collection = ('content_' + locale.value) as keyof Collections
  const content = await queryCollection(collection).path(route.path).first()
  if (!content && locale.value !== 'en') {
    return await queryCollection('content_en').first()
  }
  return content as ContentEnCollectionItem | ContentFiCollectionItem
}, {
  watch: [locale]
})

const { data: surround } = await useAsyncData(`${route.path}-surround`, () => {
  return queryCollectionItemSurroundings(('content_' + locale.value) as keyof Collections, route.path, {
    fields: ['description']
  })
})

const navigation = inject<Ref<ContentNavigationItem[]>>('navigation-' + locale.value)

const title = page.value?.seo?.title || page.value?.title
const description = page.value?.seo?.description || page.value?.description

const tocLinks = ref<PageLink[]>([{
  icon: 'i-lucide-file-pen',
  label: $t('links.edit.git'),
  to: 'https://github.com/catventurist/etp',
  target: '_blank'
}, {
  icon: 'i-lucide-star',
  label: $t('links.star'),
  to: 'https://github.com/catventurist/etp',
  target: '_blank'
/* }, {
  icon: 'simple-icons-nuxt',
  label: 'Nuxt UI',
  to: 'https://ui.nuxt.com/docs/getting-started/installation/nuxt',
  target: '_blank' */
}])

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description
})
</script>

<template>
  <div>
    <UContainer>
      <UPage v-if="page">
        <template #left>
          <UPageAside>
            <UContentNavigation
              :key="route.path"
              :collapsible="true"
              :navigation="navigation"
              highlight
              :ui="{
                linkTrailingBadge: 'font-semibold uppercase'
              }"
            />
          </UPageAside>
        </template>
        <UPageHeader
          :title="page.title"
          :description="page.description"
        />
        <UPageBody>
          <ContentRenderer
            v-if="page.body"
            :value="page"
          />
          <USeparator v-if="surround?.length" />
          <UContentSurround :surround="surround" />
        </UPageBody>
        <template
          v-if="page?.body?.toc?.links?.length"
          #right
        >
          <UContentToc :links="page.body.toc.links">
            <template #bottom>
              <USeparator
                v-if="page.body?.toc?.links?.length"
                type="dashed"
              />
              <UPageLinks
                :title="$t('links.title')"
                :links="tocLinks"
              />
              <USeparator type="dashed" />
            </template>
          </UContentToc>
        </template>
        <BotFooter />
      </UPage>
    </UContainer>
  </div>
</template>
