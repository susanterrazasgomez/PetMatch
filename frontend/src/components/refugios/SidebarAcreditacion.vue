<template>
  <div class="flex flex-col gap-4">
    <!-- Acreditación -->
    <div class="bg-teal-50/50 border border-teal-100 rounded-2xl p-6">
      <div class="flex items-center gap-2 mb-3">
        <div class="bg-teal-600 p-1.5 rounded-lg text-white">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        </div>
        <span class="text-xs font-bold text-teal-800 tracking-wider">ACREDITACIÓN ÁGIL</span>
      </div>
      <h3 class="text-xl font-bold text-teal-900 mb-2">24 a 48 Horas</h3>
      <p class="text-xs text-teal-700 mb-6">Nuestro comité revisa perfiles, fotos y antecedentes para garantizar un entorno de confianza.</p>
      
      <div class="bg-white rounded-full p-2 flex items-center justify-between border border-teal-100">
        <span class="text-[10px] text-gray-500 pl-2">Tiempo de respuesta promedio:</span>
        <span class="text-xs font-bold text-teal-700 flex items-center gap-1 pr-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          31 horas
        </span>
      </div>
    </div>

    <!-- Beneficios -->
    <div class="bg-white border border-gray-200 rounded-2xl overflow-hidden">
      <div class="bg-orange-100/50 px-6 py-3 flex justify-between items-center border-b border-gray-100">
        <h3 class="text-sm font-bold text-gray-900">Beneficios para tu Refugio</h3>
        <span class="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">100% Gratuito</span>
      </div>
      <div class="p-6 space-y-5">
        <div class="flex gap-3">
          <svg class="h-5 w-5 text-orange-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          <div><p class="text-xs font-bold text-gray-900">Algoritmo de Compatibilidad</p><p class="text-[10px] text-gray-500">Recibe el "match" de adopción basado en el perfil psicoemocional de cada mascota.</p></div>
        </div>
        <div class="flex gap-3">
          <svg class="h-5 w-5 text-orange-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
          <div><p class="text-xs font-bold text-gray-900">Carnet Digital Offline</p><p class="text-[10px] text-gray-500">Fichas y vacunas accesibles incluso sin internet en el quirófano.</p></div>
        </div>
        <div class="flex gap-3">
          <svg class="h-5 w-5 text-orange-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
          <div><p class="text-xs font-bold text-gray-900">Filtro Antifraude & Abandono</p><p class="text-[10px] text-gray-500">Validación de identidad para evitar solicitudes a tu bandeja.</p></div>
        </div>
        <div class="flex gap-3">
          <svg class="h-5 w-5 text-orange-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
          <div><p class="text-xs font-bold text-gray-900">Padrinazgo y Donaciones 0% Comisión</p><p class="text-[10px] text-gray-500">Recibe apoyo directo para alimentos y gastos médicos.</p></div>
        </div>
      </div>
    </div>

    <!-- Soporte -->
    <div class="bg-gray-50 border border-gray-200 rounded-2xl p-6 text-center">
      <svg class="h-6 w-6 text-gray-400 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      <p class="text-sm font-bold text-gray-900 mb-1">¿Tienes dudas con tus documentos?</p>
      <p class="text-xs text-gray-500 mb-3">Nuestro equipo de Alianzas te asesora directamente.</p>
      <a href="#" class="text-xs font-bold text-orange-600 hover:underline">Hablar con un especialista →</a>
    </div>
  </div>
</template>