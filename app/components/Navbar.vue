<script setup lang="ts">
// Navbar component
</script>

<template>
  <nav class="navbar">
    <div class="container">
      <NuxtLink to="/" class="logo">
        <span class="icon">📷</span>
        ASCII Cam
      </NuxtLink>
      <div class="links">
        <NuxtLink to="/">Início</NuxtLink>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background-color: #1a1a1a;
  color: #fff;
  padding: 1rem 2rem;
  border-bottom: 1px solid #333;
}

.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
}

.logo {
  font-size: 1.5rem;
  font-weight: bold;
  color: #fff;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: opacity 0.2s ease;
}

.logo:hover {
  opacity: 0.8;
}

.icon {
  font-size: 1.8rem;
}

.links a {
  color: #a1a1aa;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
}

.links a:hover,
.links a.router-link-active {
  color: #fff;
}
</style>
