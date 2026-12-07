<template>
  <div class="min-h-screen w-full bg-[#fdfbf7] font-sans flex flex-col">
    <HeaderNav />
    
    <main class="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow flex items-center justify-center">
      
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full max-w-6xl items-start">
        
        <!-- Columna Izquierda: Formulario (Ocupa más espacio) -->
        <div class="lg:col-span-8 w-full">
          <RegisterForm />
          
          <!-- Footer del formulario -->
          <div class="flex justify-between items-center mt-6 text-xs text-gray-500 px-4">
            <a href="#" class="flex items-center gap-1 hover:text-orange-600">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
              ¿Representas una fundación de rescate o albergue?
            </a>
            <a href="#" class="font-bold text-orange-600 hover:underline">Portal Refugios →</a>
          </div>
        </div>

        <!-- Columna Derecha: Beneficios y Testimonio -->
        <div class="lg:col-span-4 w-full flex flex-col gap-6">
          
          <!-- Testimonio -->
          <div class="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 relative">
            <div class="relative rounded-2xl overflow-hidden h-40 mb-4">
              <img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Mujer con perro" class="w-full h-full object-cover" />
              <div class="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded-md text-[10px] font-bold flex items-center gap-1">
                <span class="w-2 h-2 rounded-full bg-green-500"></span> Adoptante Verificada 4.9/5
              </div>
            </div>
            <p class="text-xs text-gray-600 italic mb-3">"El algoritmo de Patitas nos recomienda a Bruno hace más de 24 horas. Su conexión es inexplicable, ahora él nos cuida y nosotros a él."</p>
            <div class="flex items-center gap-2">
              <div class="w-6 h-6 bg-gray-300 rounded-full"></div>
              <div>
                <p class="text-[10px] font-bold text-gray-900">Ana Lucía & Bruno</p>
                <p class="text-[9px] text-gray-500">Adoptados en 2024</p>
              </div>
            </div>
          </div>

          <!-- Beneficios -->
          <div class="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <h3 class="text-sm font-bold text-gray-900 mb-4">Únete a más de 15,000 adoptantes conscientes</h3>
            
            <ul class="space-y-4">
              <li class="flex gap-3">
                <div class="bg-orange-100 p-1.5 rounded-lg text-orange-600 h-max"><svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg></div>
                <div>
                  <p class="text-xs font-bold text-gray-900">Match de Compatibilidad 98%</p>
                  <p class="text-[10px] text-gray-500">Análisis de 14 variables de comportamiento y energía del hogar.</p>
                </div>
              </li>
              <li class="flex gap-3">
                <div class="bg-teal-100 p-1.5 rounded-lg text-teal-600 h-max"><svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></div>
                <div>
                  <p class="text-xs font-bold text-gray-900">Trámite 3 min al registrar</p>
                  <p class="text-[10px] text-gray-500">Proceso digital ágil validado por refugios verificados en tu ciudad.</p>
                </div>
              </li>
              <li class="flex gap-3">
                <div class="bg-red-100 p-1.5 rounded-lg text-red-600 h-max"><svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg></div>
                <div>
                  <p class="text-xs font-bold text-gray-900">Alertas Tempranas de Rescates</p>
                  <p class="text-[10px] text-gray-500">Notificaciones inmediatas cuando tu peludito compatible entra en tu departamento o ciudad.</p>
                </div>
              </li>
            </ul>

            <div class="mt-6 pt-4 border-t border-gray-100 text-center">
              <p class="text-xs text-gray-500 mb-2">¿Ya tienes una cuenta en Patitas?</p>
              <RouterLink to="/login" class="text-sm font-bold text-orange-600 hover:underline flex items-center justify-center gap-1">
  Iniciar Sesión ahora
  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
</RouterLink>
            </div>
          </div>
        </div>

      </div>
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import HeaderNav from '@/components/layout/HeaderNav.vue'
import RegisterForm from '@/components/auth/RegisterForm.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
</script>