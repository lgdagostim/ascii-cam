<script setup lang="ts">
const colorMode = useColorMode()

function toggleDark() {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>

<template>
  <nav
    class="bg-white dark:bg-[#1a1a1a] text-zinc-900 dark:text-white px-8 py-4 border-b border-zinc-200 dark:border-[#333]">
    <div class="flex justify-between items-center max-w-300 mx-auto">
      <NuxtLink to="/"
        class="flex items-center gap-2 text-2xl font-bold text-zinc-900 dark:text-white no-underline transition-opacity duration-200 hover:opacity-70">
        <span class="text-[1.8rem]">📷</span>
        ASCII Cam
      </NuxtLink>

      <div class="flex items-center gap-3">
        <NuxtLink to="/"
          class="text-zinc-500 dark:text-zinc-400 no-underline font-medium transition-colors duration-300 hover:text-zinc-900 dark:hover:text-white [&.router-link-active]:text-zinc-900 dark:[&.router-link-active]:text-white">
          Início
        </NuxtLink>

        <!-- Dark mode toggle -->
        <button
          class="w-9 h-9 flex items-center justify-center rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all duration-200 border border-zinc-200 dark:border-zinc-700 cursor-pointer"
          :title="colorMode.value === 'dark' ? 'Modo claro' : 'Modo escuro'" @click="toggleDark">
          <!-- Sun icon (shown in dark mode to switch to light) -->
          <svg v-if="colorMode.value === 'dark'" xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="4" />
            <path
              d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
          </svg>
          <!-- Moon icon (shown in light mode to switch to dark) -->
          <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        </button>
      </div>
    </div>
  </nav>
</template>
