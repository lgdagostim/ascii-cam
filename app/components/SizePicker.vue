<script setup lang="ts">
// Re-exported for any consumers that still import it (kept for compatibility)
export interface AsciiSize {
  label: string
  cols: number
}

const props = defineProps<{
  modelValue: number  // number of columns (character density)
}>()

const emit = defineEmits<{
  'update:modelValue': [cols: number]
}>()
</script>

<template>
  <div class="flex items-center gap-2.5">
    <span class="text-xs text-zinc-500 uppercase tracking-widest whitespace-nowrap font-semibold select-none">
      Detalhe
    </span>
    <!-- Lower value = fewer cols = bigger chars (coarse) -->
    <!-- Higher value = more cols = finer detail -->
    <div class="flex items-center gap-1.5">
      <span class="text-[0.65rem] text-zinc-400 select-none">−</span>
      <input type="range" :value="modelValue" min="60" max="300" step="10"
        class="w-24 h-1 cursor-pointer accent-emerald-500"
        @input="emit('update:modelValue', +($event.target as HTMLInputElement).value)">
      <span class="text-[0.65rem] text-zinc-400 select-none">+</span>
    </div>
  </div>
</template>
