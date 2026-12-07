<template>
  <header class="w-full bg-white border-b border-gray-100 py-4 px-6 sticky top-0 z-50">
    <div class="max-w-[1400px] mx-auto flex items-center justify-between gap-4">
      
      <!-- Logo -->
      <div class="flex items-center gap-2 cursor-pointer">
        <div class="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
          M
        </div>
        <span class="text-xl font-bold text-gray-800 hidden sm:block">MiMascota</span>
      </div>

      <!-- Buscador -->
      <div class="flex-1 max-w-md hidden md:block">
        <div class="relative">
          <span class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </span>
          <input 
            type="text" 
            placeholder="Buscar peluditos..." 
            class="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
        </div>
      </div>

      <!-- Acciones de usuario -->
      <div class="flex items-center gap-3">
        <RouterLink 
        to="/login" 
        class="text-sm font-medium text-gray-600 hover:text-orange-500 transition-colors hidden lg:block"
>
  Iniciar Sesión
</RouterLink>
        <RouterLink 
  to="/registro" 
  class="bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium px-4 py-2 rounded-full transition-colors"
>
  Registrarse
</RouterLink>
        <!-- Botón de menú móvil (opcional por ahora) -->
        <button class="md:hidden text-gray-600">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

    </div>
  </header>
</template>

<script setup>
// Lógica del header (por ahora vacía, solo UI)
</script>