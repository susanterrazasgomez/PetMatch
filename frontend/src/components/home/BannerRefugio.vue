<template>
  <section class="bg-[#a85c30] rounded-3xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 mb-12 relative overflow-hidden">
    <!-- Texto Izquierda -->
    <div class="md:w-2/3 z-10">
      <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider mb-4 text-orange-200">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
        Red de Rescatistas y Fundaciones
      </div>
      <h2 class="text-3xl md:text-4xl font-bold mb-4 leading-tight">¿Diriges un refugio o eres rescatista independiente?</h2>
      <p class="text-orange-100 mb-8 max-w-xl text-sm md:text-base">
        Te brindamos software de gestión gratuito, difusión masiva ante más de 40,000 adoptantes verificados y herramientas digitales para coordinar hogares de tránsito sin esfuerzo.
      </p>
      <div class="flex flex-col sm:flex-row gap-4">
        <button class="bg-white text-[#a85c30] hover:bg-gray-100 font-bold px-6 py-2.5 rounded-full text-sm transition-colors flex items-center justify-center gap-2">
          Registra Albergue Gratis
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
        </button>
        <button class="bg-transparent border border-white/30 hover:bg-white/10 text-white font-medium px-6 py-2.5 rounded-full text-sm transition-colors flex items-center justify-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          Ver reportes del sector
        </button>
      </div>
    </div>

    <!-- Caja de Beneficios Derecha -->
    <div class="md:w-1/3 bg-black/20 rounded-2xl p-6 border border-white/10 z-10 w-full">
      <h4 class="text-sm font-bold mb-4 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
        Incluido en la Red Patitas:
      </h4>
      <ul class="space-y-3 text-xs text-orange-100">
        <li class="flex items-center gap-2"><svg class="h-3 w-3 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg> Fichas médicas y de salud unificadas offline</li>
        <li class="flex items-center gap-2"><svg class="h-3 w-3 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg> Difusión instantánea en el catálogo</li>
        <li class="flex items-center gap-2"><svg class="h-3 w-3 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg> Recordatorios de visitas y vacunas</li>
        <li class="flex items-center gap-2"><svg class="h-3 w-3 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg> Panel administrativo multi-usuario sin costo</li>
      </ul>
    </div>
  </section>
</template>

<script setup>
</script>