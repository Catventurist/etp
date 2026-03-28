<script setup lang="ts">
const props = defineProps({
  icon: { type: String },
  title: { type: String },
  description: { type: String }
})
</script>

<template>
  <div class="flex flex-col w-full min-h-140 justify-center items-center bg-radial from-primary/20">
    <div class="group flex flex-col text-lg items-center justify-center gap-8">
      <h2 class="bg-linear-to-r from-success to-info bg-clip-text text-transparent text-6xl lg:mt-30 font-bold">
        {{ props.title }}
      </h2>
      <div class="flex flex-row items-center justify-center px-4 gap-4">
        <UIcon
          :name="String(icon)"
          class="text-warning size-12 duration-600 group-hover:-rotate-10"
        />
        <h4 class="text-2xl text-muted text-shadow-xs text-shadow-info duration-300 group-hover:text-default">
          {{ description }}
        </h4>
      </div>
    </div>
    <div class="flex flex-1 items-center justify-center size-full px-10 lg:mt-20">
      <slot />
    </div>
  </div>
</template>
