<template>
  <div class="bg-orange-50 border-b border-orange-100 py-2 px-6">
    <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-sm">
      <div class="flex items-center gap-2 text-orange-800">
        <span class="bg-orange-500 text-white p-1 rounded-md">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        </span>
        <span class="font-medium">Lleva PetMatch contigo:</span>
        <span>Instala la app para guardar favoritos y consultar fichas médicas sin conexión a internet.</span>
      </div>
      <button class="bg-green-700 hover:bg-green-800 text-white font-medium px-4 py-1.5 rounded-full text-xs flex items-center gap-1 transition-colors mt-2 sm:mt-0">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        Instalar App
      </button>
    </div>
  </div>
</template>

<script setup>
// Lógica de PWA (por ahora solo UI)
</script>