<template>
  <div class="min-h-screen w-full bg-[#fdfbf7] font-sans flex flex-col">
    <HeaderNav />
    
    <main class="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow">
      
      <!-- Encabezado de la Página -->
      <div class="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <div class="flex flex-wrap items-center gap-2 mb-4">
            <span class="bg-teal-100 text-teal-800 text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Portal de Organizaciones & Albergues
            </span>
            <span class="text-xs text-gray-500 flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-red-500"></span> Verificación Ética Activa</span>
            <span class="text-xs text-gray-500 flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-blue-500"></span> PWA Offline Ready</span>
          </div>
          <h1 class="text-4xl font-bold text-gray-900 mb-2">
            Suma tu Organización a la <span class="text-orange-600">Red Patitas</span>
          </h1>
          <p class="text-sm text-gray-500 max-w-2xl">
            Conectamos a tu refugio o fundación con adoptantes responsables certificados, facilitando la gestión de rescates, expedientes clínicos y seguimiento post-adopción.
          </p>
        </div>
        
        <!-- Tabs superiores -->
        <div class="flex gap-2 bg-gray-100 p-1 rounded-full border border-gray-200 shrink-0">
          <button class="bg-[#8b3a0d] text-white px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            Datos & Contacto
          </button>
          <button class="text-gray-500 px-4 py-2 rounded-full text-xs font-medium flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            Acreditación Legal
          </button>
        </div>
      </div>

      <!-- Layout de 2 Columnas -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        <!-- Columna Izquierda: Formulario Largo -->
        <div class="lg:col-span-8">
          <FormularioRefugio />
        </div>

        <!-- Columna Derecha: Sidebar -->
        <div class="lg:col-span-4">
          <SidebarAcreditacion />
        </div>

      </div>

    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import HeaderNav from '@/components/layout/HeaderNav.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import FormularioRefugio from '@/components/refugios/FormularioRefugio.vue'
import SidebarAcreditacion from '@/components/refugios/SidebarAcreditacion.vue'
</script>