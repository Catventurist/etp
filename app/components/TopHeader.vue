<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const localePath = useLocalePath()

const items = computed<NavigationMenuItem[]>(() => [
  {
    /* label: $t('header.home.title'),
    icon: 'i-lucide-home',
    to: localePath('/')
  }, { */
    label: $t('header.mani.title'),
    icon: 'i-lucide-message-square-text',
    to: localePath('/manifesto')
  }, {
    label: $t('header.videos.title'),
    icon: 'i-lucide-list-video',
    to: localePath('/videos')
  }, {
    label: $t('header.stories.title'),
    icon: 'i-lucide-message-circle-plus',
    to: localePath('/stories')
  }, {
    label: $t('header.about.title'),
    icon: 'i-lucide-info',
    to: localePath('/about')
  }
  /*  }, {
    label: $t('links.github'),
    to: 'https://github.com/Catventurist/etp',
    icon: 'i-simple-icons-github',
    target: '_blank'
  }, {
    label: $t('links.youtube'),
    to: 'https://www.youtube.com/@TheEarthattheTurningPoint',
    icon: 'i-simple-icons-youtube',
    target: '_blank'
  } */
])
</script>

<template>
  <UHeader>
    <template #left>
      <NuxtLink
        :to="localePath('/')"
        class="flex flex-row items-center text-primary gap-2 duration-300 hover:translate-x-1"
      >
        <LazyNuxtImg
          src="/jarvi.webp"
          alt="tEatTP"
          :height="32"
          :width="32"
          class="w-auto rounded-lg"
        />
        {{ $t('site.title') }}
      </NuxtLink>
    </template>
    <UNavigationMenu :items="items" />
    <template #right>
      <MenuButtons class="relative" />
    </template>
    <template #body>
      <UNavigationMenu
        :items="items"
        orientation="vertical"
        class="-mx-2.5"
      />
    </template>
  </UHeader>
</template>
