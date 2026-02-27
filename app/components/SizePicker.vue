<script setup lang="ts">
export interface AsciiSize {
  label: string
  cols: number
}

const props = defineProps<{
  modelValue: AsciiSize
}>()

const emit = defineEmits<{
  'update:modelValue': [size: AsciiSize]
}>()

const sizes: AsciiSize[] = [
  { label: 'S', cols: 80 },
  { label: 'M', cols: 150 },
  { label: 'L', cols: 200 },
  { label: 'XL', cols: 260 },
]
</script>

<template>
  <div class="flex items-center gap-2">
    <span class="text-xs text-zinc-500 uppercase tracking-widest whitespace-nowrap font-semibold">
      Tamanho
    </span>
    <div class="flex gap-1">
      <button v-for="size in sizes" :key="size.label" :title="`${size.cols} colunas`"
        class="px-2 py-0.5 text-xs font-semibold text-zinc-500 bg-transparent border border-zinc-300 dark:border-[#333] rounded-md cursor-pointer tracking-wider transition-all duration-150 hover:text-zinc-800 dark:hover:text-zinc-200 hover:border-zinc-400 dark:hover:border-[#555]"
        :class="modelValue.label === size.label ? 'text-zinc-800 dark:text-zinc-200 bg-zinc-200 dark:bg-[#1f1f1f] border-zinc-400 dark:border-[#555]' : ''"
        @click="emit('update:modelValue', size)">
        {{ size.label }}
      </button>
    </div>
  </div>
</template>
