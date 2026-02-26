<script setup lang="ts">
// Componente de Câmera
</script>

<template>
  <div class="placeholder-box">
    <p>A câmera e os controles aparecerão aqui em breve.</p>
    <div class="icon-camera">📷</div>
  </div>
</template>

<style scoped>
.placeholder-box {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 400px;
  border: 2px dashed #333;
  border-radius: 16px;
  background-color: #111;
  gap: 1.5rem;
  transition: border-color 0.3s ease;
}

.placeholder-box:hover {
  border-color: #3b82f6;
}

.placeholder-box p {
  color: #71717a;
  font-size: 1.1rem;
}

.icon-camera {
  font-size: 4rem;
  opacity: 0.5;
}
</style>
