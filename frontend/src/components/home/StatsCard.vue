<template>
  <div class="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col h-full w-full">
    
    <!-- Encabezado -->
    <div class="flex items-start justify-between mb-6 w-full gap-2">
      <div class="flex items-center gap-2 text-sm font-medium text-green-700">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
        <span>Impacto Comunitario 2024</span>
      </div>
      <span class="text-[10px] text-gray-400 whitespace-nowrap">Actualizado hoy</span>
    </div>

    <!-- Estadística principal -->
    <div class="bg-orange-50/50 rounded-2xl p-4 lg:p-6 mb-4 flex items-center gap-4 border border-orange-100/50 w-full">
      <div class="w-10 h-10 lg:w-12 lg:h-12 bg-orange-500 rounded-full flex items-center justify-center text-white shrink-0">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 lg:h-6 lg:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </div>
      <div>
        <p class="text-2xl lg:text-3xl font-bold text-gray-900">+3,420</p>
        <p class="text-xs lg:text-sm text-gray-500 leading-tight">Adopciones exitosas y monitoreadas</p>
      </div>
    </div>

    <!-- Estadísticas secundarias -->
    <div class="grid grid-cols-2 gap-4 mb-6 w-full">
      <div class="bg-gray-50 rounded-2xl p-3 lg:p-4 border border-gray-100">
        <div class="flex items-center gap-1 text-gray-500 mb-1">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span class="text-xs font-medium">Refugios</span>
        </div>
        <p class="text-lg lg:text-xl font-bold text-gray-900">148</p>
        <p class="text-[10px] text-gray-500">Certificados</p>
      </div>
      <div class="bg-gray-50 rounded-2xl p-3 lg:p-4 border border-gray-100">
        <div class="flex items-center gap-1 text-gray-500 mb-1">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span class="text-xs font-medium">Retención</span>
        </div>
        <p class="text-lg lg:text-xl font-bold text-gray-900">99.4%</p>
        <p class="text-[10px] text-gray-500">Hogares definitivos</p>
      </div>
    </div>

    <!-- Testimonios -->
    <div class="mt-auto w-full">
      <p class="text-xs font-medium text-gray-700 mb-1 leading-tight">"13 match de personalidad fue exacto."</p>
      <p class="text-[10px] text-gray-500 mb-3">— Claudia Mendoza, Miraflores</p>
      <div class="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-2">
        <a href="#" class="text-xs font-medium text-orange-600 hover:text-orange-700 flex items-center gap-1">
          Ver historias y reseñas
          <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </a>
        <span class="text-[9px] text-gray-400 flex items-center gap-1 whitespace-nowrap">
          <span class="w-1.5 h-1.5 rounded-full bg-green-500"></span>
          9 mascotas adoptadas hoy
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
// Lógica de estadísticas (por ahora solo UI)
</script>