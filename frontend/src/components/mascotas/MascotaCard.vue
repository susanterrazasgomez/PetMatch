<template>
  <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full hover:shadow-md transition-shadow">
    
    <!-- Imagen y Badges -->
    <div class="relative h-48 w-full bg-gray-200">
      <img :src="mascota.imagen" :alt="mascota.nombre" class="w-full h-full object-cover" />
      
      <!-- Badge Superior Izquierdo -->
      <div class="absolute top-3 left-3 flex flex-col gap-1">
        <span :class="['text-[10px] font-bold px-2 py-1 rounded-md text-white', mascota.colorBadge]">
          {{ mascota.badge }}
        </span>
        <span v-if="mascota.esNuevo" class="text-[10px] font-bold px-2 py-1 rounded-md bg-green-500 text-white w-max">
          Nuevo
        </span>
      </div>

      <!-- Botón Favorito -->
      <button class="absolute top-3 right-3 w-8 h-8 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-gray-500 hover:text-red-500 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
      </button>

      <!-- Badges Inferiores -->
      <div class="absolute bottom-3 left-3 flex items-center gap-2">
        <span class="text-[10px] font-medium px-2 py-1 rounded-full bg-black/50 text-white backdrop-blur flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" /></svg>
          {{ mascota.refugio }}
        </span>
      </div>
      <div class="absolute bottom-3 right-3">
         <span class="text-[10px] font-bold px-2 py-1 rounded-full bg-green-100 text-green-800">
          {{ mascota.match }}% Match
        </span>
      </div>
    </div>

    <!-- Información -->
    <div class="p-5 flex flex-col flex-grow">
      <div class="flex justify-between items-start mb-1">
        <h3 class="text-xl font-bold text-gray-900">{{ mascota.nombre }}</h3>
        <span class="bg-teal-50 text-teal-700 text-[10px] font-bold px-2 py-1 rounded-full">{{ mascota.edad }}</span>
      </div>
      <p class="text-xs text-gray-500 mb-4">{{ mascota.raza }} • {{ mascota.sexo }}</p>

      <!-- Atributos -->
      <div class="flex items-center justify-between text-center mb-4 text-[10px] text-gray-600">
        <div class="flex flex-col items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
          <span>{{ mascota.caracteristica1 }}</span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
          <span>{{ mascota.caracteristica2 }}</span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          <span>{{ mascota.caracteristica3 }}</span>
        </div>
      </div>

      <p class="text-xs text-gray-500 line-clamp-3 mb-6 flex-grow">{{ mascota.descripcion }}</p>

      <button class="w-full bg-orange-600 hover:bg-orange-700 text-white font-medium py-2.5 rounded-lg text-sm transition-colors flex items-center justify-center gap-2 mt-auto">
        Conocer a {{ mascota.nombre }}
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  mascota: {
    type: Object,
    required: true
  }
})
</script>