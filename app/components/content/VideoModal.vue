<script setup lang="ts">
const props = defineProps({
  icon: { type: String, default: 'i-lucide-video' },
  title: { type: String, default: 'Trailer' },
  description: { type: String, default: 'Video' },
  video: { type: String, default: 'https://www.youtube-nocookie.com/embed/dKTxlqAd4RY' }
})
</script>

<template>
  <LazyUModal
    :title="props.title || $t('header.trailer.title')"
    :description="description || $t('header.trailer.description')"
    :close="{
      color: 'primary',
      variant: 'ghost',
      class: 'rounded-full'
    }"
  >
    <UButton
      :label="$t('header.trailer.watch')"
      :icon="icon"
      color="neutral"
      variant="subtle"
    />
    <template #body>
      <iframe
        :src="video"
        :title="$t('header.trailer.title')"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen
        style="aspect-ratio: 16/9"
        class="h-full"
      />
    </template>
  </LazyUModal>
</template>
