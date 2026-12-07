<template>
  <!-- Añadimos w-full y h-full -->
  <div class="bg-white rounded-3xl p-6 lg:p-8 shadow-sm border border-gray-100 flex flex-col justify-center h-full w-full relative overflow-hidden">
    
    <!-- Badges superiores -->
    <div class="flex flex-wrap gap-2 mb-6">
      <!-- ... (deja tus badges igual) ... -->
    </div>

    <!-- Título y descripción -->
    <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
      Encuentra al nuevo <br />
      <span class="text-orange-500">integrante de tu familia</span> hoy
    </h1>
    <p class="text-gray-500 mb-8 max-w-lg text-sm sm:text-base">
      Conectamos corazones rescatados con hogares conscientes. Cada adopción en PetMatch incluye historial clínico digital, soporte veterinario y seguimiento ético garantizado.
    </p>

    <!-- Barra de búsqueda / Filtros -->
    <div class="bg-gray-50 p-4 rounded-2xl border border-gray-200 w-full">
      <!-- Aseguramos que el grid interno use todo el ancho y tenga buen gap -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 w-full">
        <!-- Especie -->
        <div class="w-full">
          <label class="block text-xs font-medium text-gray-500 mb-1">Especie</label>
          <select class="w-full bg-transparent text-sm font-semibold text-gray-800 focus:outline-none cursor-pointer truncate">
            <option>Cualquiera</option>
            <option>Perro</option>
            <option>Gato</option>
          </select>
        </div>
        <!-- Tamaño -->
        <div class="w-full">
          <label class="block text-xs font-medium text-gray-500 mb-1">Tamaño</label>
          <select class="w-full bg-transparent text-sm font-semibold text-gray-800 focus:outline-none cursor-pointer truncate">
            <option>Todos</option>
            <option>Pequeño</option>
            <option>Mediano</option>
            <option>Grande</option>
          </select>
        </div>
        <!-- Edad -->
        <div class="w-full">
          <label class="block text-xs font-medium text-gray-500 mb-1">Edad</label>
          <select class="w-full bg-transparent text-sm font-semibold text-gray-800 focus:outline-none cursor-pointer truncate">
            <option>Cualquiera</option>
            <option>Cachorro</option>
            <option>Adulto</option>
          </select>
        </div>
        <!-- Ubicación -->
        <div class="w-full">
          <label class="block text-xs font-medium text-gray-500 mb-1">Ubicación</label>
          <div class="flex items-center gap-1 w-full">
            <!-- Icono -->
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <select class="w-full bg-transparent text-sm font-semibold text-gray-800 focus:outline-none cursor-pointer truncate">
              <option>Mi ubicación</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Botones de acción del buscador -->
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-gray-200 w-full">
        <!-- ... (deja el texto de verificación igual) ... -->
                <RouterLink 
          to="/catalogo" 
          class="w-full sm:w-auto bg-orange-600 hover:bg-orange-700 text-white font-medium px-6 py-2.5 rounded-full text-sm transition-colors flex items-center justify-center gap-2 shrink-0 cursor-pointer"
        >
          Explorar Peluditos
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </RouterLink>
      </div>
    </div>
  </div>
</template>
<script setup>
import { RouterLink } from 'vue-router'
</script>