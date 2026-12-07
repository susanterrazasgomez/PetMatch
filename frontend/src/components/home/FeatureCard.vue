<template>
  <div :class="['rounded-3xl p-6 border shadow-sm flex flex-col h-full', colorFondo]">
    <!-- Icono -->
    <div :class="['w-10 h-10 rounded-full flex items-center justify-center mb-4', colorIcono]">
      <slot name="icono"></slot>
    </div>
    
    <!-- Etiqueta (opcional) -->
    <div v-if="etiqueta" class="mb-2">
      <span :class="['text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider', colorEtiqueta]">
        {{ etiqueta }}
      </span>
    </div>

    <!-- Título y texto -->
    <h3 class="text-lg font-bold text-gray-900 mb-2">{{ titulo }}</h3>
    <p class="text-sm text-gray-600 mb-6 flex-grow">{{ descripcion }}</p>
    
    <!-- Botón / Acción inferior -->
    <div class="mt-auto">
      <slot name="accion"></slot>
    </div>
  </div>
</template>

<script setup>
defineProps({
  titulo: String,
  descripcion: String,
  etiqueta: String,
  colorFondo: { type: String, default: 'bg-white border-gray-100' },
  colorIcono: { type: String, default: 'bg-gray-100 text-gray-600' },
  colorEtiqueta: { type: String, default: 'bg-gray-100 text-gray-600' }
})
</script>