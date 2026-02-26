<template>
  <div class="layout-default">
    <Navbar />
    <main class="main-content">
      <slot />
    </main>
  </div>
</template>

<style>
/* CSS Global básico para o projeto */
html,
body {
  margin: 0;
  padding: 0;
  font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  background-color: #0d0d0d;
  color: #ececec;
  min-height: 100vh;
}

* {
  box-sizing: border-box;
}

.layout-default {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  padding: 0.5rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}
</style>
