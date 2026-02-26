<script setup lang="ts">
// Página principal
</script>

<template>
  <div class="page-index">
    <header class="hero">
      <h1>Bem-vindo ao ASCII Cam</h1>
      <p>Transforme a imagem da sua câmera em arte ASCII em tempo real!</p>
    </header>

    <div class="app-container">
      <Camera />
    </div>
  </div>
</template>

<style scoped>
.page-index {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.hero {
  text-align: center;
  margin-bottom: 3rem;
  margin-top: 0.25rem;
}

h1 {
  font-size: 3rem;
  font-weight: 800;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #10b981, #3b82f6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  color: transparent;
}

p {
  font-size: 1.25rem;
  color: #a1a1aa;
  max-width: 600px;
  margin: 0 auto;
}

.app-container {
  width: 100%;
  max-width: 800px;
}
</style>
