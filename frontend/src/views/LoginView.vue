<template>
  <div class="min-h-screen w-full bg-[#fdfbf7] font-sans flex flex-col">
    <HeaderNav />
    
    <main class="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow flex items-center justify-center">
      
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full max-w-5xl items-center">
        
        <!-- Columna Izquierda: Testimonio -->
        <div class="hidden lg:flex flex-col justify-center">
          <div class="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 relative">
            <span class="bg-orange-100 text-orange-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-6 inline-block">
              Comunidad Patitas Verificada
            </span>
            <h2 class="text-3xl font-bold text-gray-900 mb-4 leading-tight">
              Cada inicio de sesión acerca a un <span class="text-orange-600">hogar lleno de amor.</span>
            </h2>
            <p class="text-sm text-gray-500 mb-8">
              Conecta con refugios y rescatistas con procesos de verificación validados mediante tecnología de adopción transparente y seguimiento veterinario.
            </p>
            
            <div class="relative rounded-2xl overflow-hidden h-48 bg-gray-200">
              <img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Mujer con perro" class="w-full h-full object-cover" />
              <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white">
                <p class="font-bold text-sm">Mateo & Milo</p>
                <p class="text-[10px] text-gray-200">Adoptado en Lima, hace 2 meses • Refugio San Roque</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Columna Derecha: Formulario -->
        <div class="w-full">
          <LoginForm />
        </div>

      </div>
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import HeaderNav from '@/components/layout/HeaderNav.vue'
import LoginForm from '@/components/auth/LoginForm.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
</script>