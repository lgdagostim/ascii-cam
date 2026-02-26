<script setup lang="ts">
export interface AsciiSize {
  label: string
  cols: number
  rows: number
}

const props = defineProps<{
  modelValue: AsciiSize
}>()

const emit = defineEmits<{
  'update:modelValue': [size: AsciiSize]
}>()

const sizes: AsciiSize[] = [
  { label: 'S', cols: 80, rows: 40 },
  { label: 'M', cols: 150, rows: 75 },
  { label: 'L', cols: 200, rows: 100 },
  { label: 'XL', cols: 260, rows: 130 },
]
</script>

<template>
  <div class="size-picker">
    <span class="size-picker-label">Tamanho</span>
    <div class="size-options">
      <button v-for="size in sizes" :key="size.label" class="size-btn"
        :class="{ active: modelValue.label === size.label }" :title="`${size.cols}×${size.rows} caracteres`"
        @click="emit('update:modelValue', size)">
        {{ size.label }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.size-picker {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.size-picker-label {
  font-size: 0.75rem;
  color: #71717a;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  white-space: nowrap;
  font-weight: 600;
}

.size-options {
  display: flex;
  gap: 0.3rem;
}

.size-btn {
  padding: 0.2rem 0.55rem;
  font-size: 0.75rem;
  font-weight: 600;
  color: #71717a;
  background: transparent;
  border: 1px solid #333;
  border-radius: 6px;
  cursor: pointer;
  transition: color 0.15s ease, border-color 0.15s ease, background 0.15s ease;
  letter-spacing: 0.03em;
}

.size-btn:hover {
  color: #e4e4e7;
  border-color: #555;
}

.size-btn.active {
  color: #e4e4e7;
  background: #1f1f1f;
  border-color: #555;
}
</style>
