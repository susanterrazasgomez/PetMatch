<template>
  <div class="min-h-screen w-full bg-[#fdfbf7] font-sans flex flex-col">
    <HeaderNav />
    
    <main class="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow">
      
      <!-- Título y Tabs -->
      <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-gray-200 pb-4">
        <div>
          <h1 class="text-2xl font-bold text-gray-900 mb-1 flex items-center gap-2">
            <span class="text-orange-500">▪</span> Mis Procesos de Solicitud de Adopción
          </h1>
          <p class="text-xs text-gray-500">Seguimiento transparente y verificaciones veterinarias en tiempo real.</p>
        </div>
        
        <div class="flex bg-gray-100 p-1 rounded-full">
          <button class="bg-white text-gray-900 shadow-sm px-4 py-1.5 rounded-full text-xs font-bold">En Curso (2)</button>
          <button class="text-gray-500 px-4 py-1.5 rounded-full text-xs font-medium hover:text-gray-900 transition-colors">Aprobadas (1)</button>
          <button class="text-gray-500 px-4 py-1.5 rounded-full text-xs font-medium hover:text-gray-900 transition-colors">Historial</button>
        </div>
      </div>

      <!-- Lista de Procesos -->
      <div class="w-full">
        <ProcesoTarjeta 
          v-for="proceso in listaProcesos" 
          :key="proceso.id" 
          :proceso="proceso" 
        />
      </div>

    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import HeaderNav from '@/components/layout/HeaderNav.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import ProcesoTarjeta from '@/components/mascotas/ProcesoTarjeta.vue'

// Datos Mock para la vista
const listaProcesos = ref([
  {
    id: 1,
    mascota: 'Rocky',
    imagen: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    refugio: 'Refugio San Roque',
    fecha: 'Actualizado hace 2 horas',
    estado: 'en-curso'
  },
  {
    id: 2,
    mascota: 'Milo',
    imagen: 'https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    refugio: 'Albergue San Roque',
    fecha: '',
    estado: 'pendiente'
  }
])
</script>