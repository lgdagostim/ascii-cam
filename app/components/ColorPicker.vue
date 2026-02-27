<script setup lang="ts">
const props = defineProps<{
  modelValue: string
}>()

const emit = defineEmits<{
  'update:modelValue': [color: string]
}>()

const colors = [
  { label: 'Verde Matrix', value: '#10b981' },
  { label: 'Branco', value: '#f4f4f5' },
  { label: 'Âmbar', value: '#f59e0b' },
  { label: 'Ciano', value: '#22d3ee' },
  { label: 'Rosa', value: '#f472b6' },
  { label: 'Laranja', value: '#fb923c' },
  { label: 'Violeta', value: '#a78bfa' },
  { label: 'Vermelho', value: '#f87171' },
]
</script>

<template>
  <div class="flex items-center gap-3">
    <span class="text-xs text-zinc-500 dark:text-zinc-500 uppercase tracking-widest whitespace-nowrap font-semibold">
      Cor
    </span>
    <div class="flex gap-1.5 flex-wrap">
      <button v-for="color in colors" :key="color.value" :title="color.label"
        :style="{ '--swatch-color': color.value, backgroundColor: color.value }"
        class="w-5 h-5 rounded-full border-2 cursor-pointer p-0 transition-all duration-150 border-transparent hover:scale-125"
        :class="modelValue === color.value ? 'scale-110 border-white dark:border-white' : ''" style="box-shadow: none;"
        @mouseenter="(e) => { if (modelValue !== color.value) (e.target as HTMLElement).style.boxShadow = `0 0 6px ${color.value}` }"
        @mouseleave="(e) => { if (modelValue !== color.value) (e.target as HTMLElement).style.boxShadow = 'none' }"
        @click="emit('update:modelValue', color.value)" />
    </div>
  </div>
</template>

<style scoped>
/* Active swatch glow — requires knowing the runtime color value, not expressible in pure Tailwind */
button[style*='--swatch-color'].scale-110 {
  box-shadow: 0 0 8px var(--swatch-color);
}
</style>
