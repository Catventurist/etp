<script setup lang="ts">
import { withLeadingSlash } from 'ufo'
import type { LandingEnCollectionItem, LandingFiCollectionItem, PageCollections } from '@nuxt/content'

const route = useRoute()
const { locale } = useI18n()
const slug = computed(() => Array.isArray(route.params.slug) ? withLeadingSlash(String(route.params.slug.join('/'))) : withLeadingSlash(String(route.params.slug)))

const { data: page } = await useAsyncData('landing-' + slug.value, async () => {
  const collection = ('landing_' + locale.value) as keyof PageCollections
  const content = await queryCollection(collection).first()
  if (!content && locale.value !== 'en') {
    return await queryCollection('landing_en').first()
  }
  return content as LandingEnCollectionItem | LandingFiCollectionItem
}, {
  watch: [locale]
})

const title = page.value?.seo?.title || page.value?.title
const description = page.value?.seo?.description || page.value?.description

const el = useTemplateRef('el')

const { style } = useScrollShadow(el)

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description
})
</script>

<template>
  <div
    ref="el"
    class="max-h-132 overflow-y-auto mx-2"
    :style="style"
  >
    <ContentRenderer
      v-if="page"
      :value="page"
    />
    <!-- <div
      v-else
      class="h-screen w-full flex flex-col justify-between items-center md:py-20"
    >
      <p class="text-4xl text-warning">
        404
      </p>
      <h1 class="text-3xl text-primary">
        Page not found
      </h1>
      <p>This page requres a reload for {{ locale }} language.</p>
    </div> -->
    <BotFooter />
  </div>
</template>
