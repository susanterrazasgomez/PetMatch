<template>
  <div class="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm mb-4">
    
    <!-- Encabezado de la tarjeta -->
    <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
      <div class="flex items-center gap-4">
        <img :src="proceso.imagen" :alt="proceso.mascota" class="w-16 h-16 rounded-xl object-cover" />
        <div>
          <h3 class="text-lg font-bold text-gray-900 flex items-center gap-2">
            {{ proceso.mascota }}
            <span v-if="proceso.estado === 'en-curso'" class="bg-teal-100 text-teal-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
              <span class="w-1.5 h-1.5 rounded-full bg-teal-600"></span> Paso 3 de 4: En Curso
            </span>
            <span v-else class="bg-orange-100 text-orange-800 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
              <span class="w-1.5 h-1.5 rounded-full bg-orange-600"></span> Esperando confirmación
            </span>
          </h3>
          <p class="text-xs text-gray-500">{{ proceso.refugio }}</p>
          <p v-if="proceso.fecha" class="text-[10px] text-gray-400 mt-0.5">{{ proceso.fecha }}</p>
        </div>
      </div>
      
      <!-- Botones de acción superior -->
      <div class="flex items-center gap-2 w-full md:w-auto">
        <button v-if="proceso.estado === 'en-curso'" class="flex-1 md:flex-none bg-[#8b3a0d] hover:bg-[#6d2d0a] text-white text-xs font-medium px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
          Entrar a la Videollamada
        </button>
        <button class="flex-1 md:flex-none bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-medium px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
          Mensaje al Albergue
        </button>
      </div>
    </div>

    <!-- Timeline (Solo si está en curso) -->
    <div v-if="proceso.estado === 'en-curso'" class="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-0 mt-8 px-2">
      
      <!-- Línea conectora de fondo -->
      <div class="hidden md:block absolute top-3 left-8 right-8 h-0.5 bg-gray-200 -z-10"></div>

      <!-- Paso 1 -->
      <div class="flex md:flex-col items-center md:text-center gap-3 md:gap-1 z-10 w-full md:w-1/4 relative">
        <div class="w-6 h-6 rounded-full bg-teal-600 text-white flex items-center justify-center shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>
        </div>
        <div class="bg-gray-50 md:bg-transparent p-2 md:p-0 rounded-lg w-full text-left md:text-center mt-1">
          <p class="text-[10px] font-bold text-gray-400 uppercase">Paso 1</p>
          <p class="text-xs font-bold text-gray-900">Solicitud Enviada</p>
          <p class="text-[10px] text-gray-400">Completado 3 Oct</p>
        </div>
      </div>

      <!-- Paso 2 -->
      <div class="flex md:flex-col items-center md:text-center gap-3 md:gap-1 z-10 w-full md:w-1/4 relative">
        <div class="w-6 h-6 rounded-full bg-teal-600 text-white flex items-center justify-center shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>
        </div>
        <div class="bg-gray-50 md:bg-transparent p-2 md:p-0 rounded-lg w-full text-left md:text-center mt-1">
          <p class="text-[10px] font-bold text-gray-400 uppercase">Paso 2</p>
          <p class="text-xs font-bold text-gray-900">Revisión de Hogar</p>
          <p class="text-[10px] text-gray-400">Entrevista completada</p>
        </div>
      </div>

      <!-- Paso 3 (Activo) -->
      <div class="flex md:flex-col items-center md:text-center gap-3 md:gap-1 z-10 w-full md:w-1/4 relative">
        <div class="w-6 h-6 rounded-full border-2 border-teal-600 bg-white flex items-center justify-center shrink-0">
          <div class="w-2 h-2 rounded-full bg-teal-600"></div>
        </div>
        <div class="bg-teal-50 border border-teal-100 md:bg-transparent md:border-none p-2 md:p-0 rounded-lg w-full text-left md:text-center mt-1">
          <p class="text-[10px] font-bold text-teal-600 uppercase">Paso 3 • Activo</p>
          <p class="text-xs font-bold text-teal-800">Visita Virtual</p>
          <p class="text-[10px] text-teal-600 font-medium">Programada para mañana</p>
        </div>
      </div>

      <!-- Paso 4 (Pendiente) -->
      <div class="flex md:flex-col items-center md:text-center gap-3 md:gap-1 z-10 w-full md:w-1/4 relative">
        <div class="w-6 h-6 rounded-full border-2 border-gray-300 bg-white flex items-center justify-center shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
        </div>
        <div class="bg-gray-50 md:bg-transparent p-2 md:p-0 rounded-lg w-full text-left md:text-center mt-1">
          <p class="text-[10px] font-bold text-gray-400 uppercase">Paso 4</p>
          <p class="text-xs font-bold text-gray-500">Firma & Contrato</p>
          <p class="text-[10px] text-gray-400">Pendiente de firma</p>
        </div>
      </div>
    </div>

    <!-- Estado Pendiente (Milo) -->
    <div v-if="proceso.estado === 'pendiente'" class="flex flex-col md:flex-row items-center justify-between border-t border-gray-100 pt-4 mt-4 gap-4">
      <p class="text-xs text-gray-500 flex items-center gap-2">
        <span class="w-2 h-2 rounded-full bg-orange-400"></span>
        Formulario y perfil psicoemocional completados. Pendiente de validación por el refugio.
      </p>
      <div class="flex gap-2 w-full md:w-auto">
        <button class="flex-1 md:flex-none bg-white border border-gray-200 text-gray-700 text-xs font-medium px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
          Seguir Historial de Visita
        </button>
        <button class="flex-1 md:flex-none bg-white border border-gray-200 text-gray-700 text-xs font-medium px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
          Ver Expediente
        </button>
      </div>
    </div>

  </div>
</template>

<script setup>
defineProps({
  proceso: {
    type: Object,
    required: true
  }
})
</script>