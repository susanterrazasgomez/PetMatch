<template>
  <div class="min-h-screen w-full bg-gray-50 font-sans">
    <HeaderNav />
    
    <main class="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      <!-- Encabezado -->
      <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div class="flex items-center gap-2 text-xs font-medium text-gray-500 mb-4 md:mb-0">
          <span class="w-2 h-2 rounded-full bg-orange-500"></span>
          DISPONIBLES PARA ADOPCIÓN INMEDIATA
        </div>
        <p class="text-xs text-gray-500 max-w-sm">
          Todos los animales cuentan con protocolo de esterilización, vacunas al día y test de convivencia a cargo del refugio.
        </p>
      </div>

      <h1 class="text-3xl font-bold text-gray-900 mb-6">Peluditos esperando por ti</h1>

      <!-- Filtros -->
      <FiltrosBar />

      <!-- Grid de Mascotas -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <MascotaCard 
          v-for="mascota in listaMascotas" 
          :key="mascota.id" 
          :mascota="mascota" 
        />
      </div>

    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import HeaderNav from '@/components/layout/HeaderNav.vue'
import FiltrosBar from '@/components/mascotas/FiltrosBar.vue'
import MascotaCard from '@/components/mascotas/MascotaCard.vue'
import { obtenerMascotas } from '@/services/mockService.js'

const listaMascotas = ref([])
const cargando = ref(true)

onMounted(async () => {
  try {
    listaMascotas.value = await obtenerMascotas()
  } catch (error) {
    console.error("Error al cargar mascotas:", error)
  } finally {
    cargando.value = false
  }
})
</script>