<template>
  <div class="min-h-screen w-full bg-gray-50 font-sans flex flex-col">
    <HeaderNav />
    <PwaNotificationBar />
    
    <main class="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow">
      <!-- Parte 1: Hero + Stats -->
      <div class="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8 w-full">
        <div class="xl:col-span-2 w-full">
          <HeroSection />
        </div>
        <div class="xl:col-span-1 w-full">
          <StatsCard />
        </div>
      </div>

      <!-- Parte 2: Tarjetas de Características -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-8">
        <FeatureCard 
          titulo="Tecnología PWA Ultraligera" 
          descripcion="Instala en 1 toque. Recibe alertas de nuevas camadas compatibles en tu zona y consulta historiales veterinarios en el quirófano o donde no tengas cobertura."
          colorFondo="bg-teal-50 border-teal-100"
          colorIcono="bg-teal-600 text-white"
        >
          <template #icono><svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg></template>
          <template #accion>
            <div class="flex items-center gap-2 text-xs text-teal-700 font-medium"><span class="w-1.5 h-1.5 rounded-full bg-teal-600"></span>Sin consumo de almacenamiento pesado</div>
          </template>
        </FeatureCard>

        <FeatureCard 
          titulo="¿Gestionas un Refugio o Rescate?" 
          descripcion="Centraliza solicitudes, valida candidatos eficaz y gestiona hogares temporales desde tu propio dashboard optimizado para móviles."
          etiqueta="Portal Oficial"
          colorFondo="bg-gray-200/50 border-gray-300"
          colorIcono="bg-gray-800 text-white"
          colorEtiqueta="bg-gray-300 text-gray-700"
        >
          <template #icono><svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg></template>
          <template #accion>
            <button class="w-full bg-green-800 hover:bg-green-900 text-white text-sm font-medium py-2.5 rounded-lg transition-colors">Registra Organización →</button>
          </template>
        </FeatureCard>

        <FeatureCard 
          titulo="Test de Compatibilidad" 
          descripcion="Responde 5 breves preguntas sobre tus tiempos, espacio y energía. Descubre al peludito con más afinidad contigo."
          etiqueta="Algoritmo Patitas 2.0"
          colorFondo="bg-orange-50 border-orange-100"
          colorIcono="bg-orange-500 text-white"
          colorEtiqueta="bg-orange-200 text-orange-800"
        >
          <template #icono><svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></template>
          <template #accion>
            <button class="w-full bg-white border border-orange-200 hover:bg-orange-100 text-orange-600 text-sm font-medium py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg> Comenzar Test Rápido (1 min)
            </button>
          </template>
        </FeatureCard>
      </div>

      <!-- Parte 3: Cómo funciona + Banner -->
      <ComoFunciona />
      <BannerRefugio />

    </main>
    
    <!-- Footer fuera del main para que ocupe todo el ancho -->
    <AppFooter />
  </div>
</template>

<script setup>
import HeaderNav from '@/components/layout/HeaderNav.vue'
import PwaNotificationBar from '@/components/layout/PwaNotificationBar.vue'
import HeroSection from '@/components/home/HeroSection.vue'
import StatsCard from '@/components/home/StatsCard.vue'
import FeatureCard from '@/components/home/FeatureCard.vue'
import ComoFunciona from '@/components/home/ComoFunciona.vue'
import BannerRefugio from '@/components/home/BannerRefugio.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
</script>