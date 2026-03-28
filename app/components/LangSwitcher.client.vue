<script setup lang="ts">
const { locales, locale } = useI18n()
const availableLocales = computed(() => {
  return locales.value.filter(i => i.code !== locale.value)
})
const switchLocalePath = useSwitchLocalePath()
</script>

<template>
  <div>
    <UButton
      v-for="local in availableLocales"
      :key="local.code"
      :title="$t('links.locale')"
      :icon="local.icon"
      :to="switchLocalePath(local.code)"
      variant="ghost"
    />
  </div>
</template>
