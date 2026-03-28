<template>
  <UFooter>
    <template #left>
      <p class="text-muted text-sm">
        Catventurist © {{ new Date().getFullYear() }}
      </p>
    </template>
    <template #right>
      <ClientOnly>
        <UButton
          :title="$t('links.view.git')"
          color="neutral"
          variant="ghost"
          to="https://github.com/Catventurist/etp"
          target="_blank"
          icon="i-simple-icons-github"
          aria-label="GitHub"
        />
        <UButton
          :title="$t('links.view.you')"
          color="error"
          variant="ghost"
          to="https://www.youtube.com/@TheEarthattheTurningPoint"
          target="_blank"
          icon="i-simple-icons-youtube"
          aria-label="Youtube"
        />
      </ClientOnly>
    </template>
  </UFooter>
</template>
