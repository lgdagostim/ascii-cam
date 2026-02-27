<template>
  <nav class="bg-[#1a1a1a] text-white px-8 py-4 border-b border-[#333]">
    <div class="flex justify-between items-center max-w-300 mx-auto">
      <NuxtLink to="/"
        class="flex items-center gap-2 text-2xl font-bold text-white no-underline transition-opacity duration-200 hover:opacity-80">
        <span class="text-[1.8rem]">📷</span>
        ASCII Cam
      </NuxtLink>
      <div class="flex gap-4">
        <NuxtLink to="/"
          class="text-zinc-400 no-underline font-medium transition-colors duration-300 hover:text-white [&.router-link-active]:text-white">
          Início
        </NuxtLink>
      </div>
    </div>
  </nav>
</template>
