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
  <div class="color-picker">
    <span class="color-picker-label">Cor</span>
    <div class="swatches">
      <button v-for="color in colors" :key="color.value" class="swatch" :class="{ active: modelValue === color.value }"
        :title="color.label" :style="{ '--swatch-color': color.value }"
        @click="emit('update:modelValue', color.value)" />
    </div>
  </div>
</template>

<style scoped>
.color-picker {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.color-picker-label {
  font-size: 0.75rem;
  color: #71717a;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  white-space: nowrap;
  font-weight: 600;
}

.swatches {
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
}

.swatch {
  width: 1.25rem;
  height: 1.25rem;
  border-radius: 50%;
  background-color: var(--swatch-color);
  border: 2px solid transparent;
  cursor: pointer;
  transition: transform 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
  padding: 0;
}

.swatch:hover {
  transform: scale(1.2);
  box-shadow: 0 0 6px var(--swatch-color);
}

.swatch.active {
  border-color: #fff;
  transform: scale(1.15);
  box-shadow: 0 0 8px var(--swatch-color);
}
</style>
