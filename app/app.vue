<script setup lang="ts">
import type { PageCollections } from '@nuxt/content'
import { findPageChildren } from '@nuxt/content/utils'
import * as locales from '@nuxt/ui/locale'
import colors from 'tailwindcss/colors'

const { locale } = useI18n()
const lang = computed(() => locales[locale.value].code)
const dir = computed(() => locales[locale.value].dir)
const { finalizePendingLocaleChange } = useI18n()
const onBeforeEnter = async () => {
  await finalizePendingLocaleChange()
}
const localePath = useLocalePath()
const appConfig = useAppConfig()
const colorMode = useColorMode()
const color = computed(() => colorMode.value === 'dark' ? (colors as never)[appConfig.ui.colors?.neutral as string][900] : 'white')

const { data: navigation } = await useAsyncData('navigation-' + locale.value, () => {
  return queryCollectionNavigation('content_' + locale.value as keyof PageCollections)
})

const { data: files } = useLazyAsyncData('search-' + locale.value, () => queryCollectionSearchSections('content_' + locale.value as keyof PageCollections, {
  ignoredTags: ['style']
}), {
  server: false,
  watch: [locale]
})

const links = [{
  label: 'Youtube',
  to: 'https://www.youtube.com/@TheEarthattheTurningPoint',
  icon: 'i-simple-icons-youtube',
  target: '_blank'
}, {
  label: 'Github',
  to: 'https://github.com/Catventurist/etp',
  icon: 'i-simple-icons-github',
  target: '_blank'

}]

const searchTerm = ref('')

const navi = findPageChildren(navigation.value, localePath('/'))

provide('navigation-' + locale.value, navi)

useHead({
  meta: [
    { charset: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { key: 'theme-color', name: 'theme-color', content: color }
  ],
  link: [
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.ico' }
  ],
  htmlAttrs: {
    lang,
    dir
  }
})

useSeoMeta({
  titleTemplate: `%s - ` + $t('site.title'),
  ogSiteName: $t('site.title'),
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <UApp :locale="locales[locale]">
    <NuxtRouteAnnouncer />
    <TopHeader />
    <UMain>
      <NuxtPage
        :transition="{
          name: 'page',
          mode: 'out-in',
          onBeforeEnter
        }"
      />
    </UMain>
    <ClientOnly>
      <LazyUContentSearch
        v-model:search-term="searchTerm"
        :files="files"
        shortcut="meta_k"
        :navigation="navi"
        :links="links"
        :fuse="{ resultLimit: 42 }"
      />
    </ClientOnly>
  </UApp>
</template>

<style>
.page-enter-active,
.page-leave-active {
  transition: all 0.3s;
}
.page-enter-from,
.page-leave-to {
  opacity: 0;
  filter: blur(1rem);
}
</style>
