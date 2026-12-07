<template>
  <footer class="bg-gray-50 border-t border-gray-200 pt-12 pb-6 w-full">
    <div class="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        
        <!-- Columna 1: Logo y descripción -->
        <div>
          <div class="flex items-center gap-2 mb-4">
            <div class="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg">M</div>
            <span class="text-xl font-bold text-gray-800">MiMascota</span>
          </div>
          <p class="text-xs text-gray-500 leading-relaxed mb-6">
            Plataforma progresiva dedicada a conectar animales rescatados con hogares amorosos mediante adopciones éticas, transparentes y seguimiento de salud continuo.
          </p>
        </div>

        <!-- Columna 2: Comunidad -->
        <div>
          <h4 class="text-sm font-bold text-gray-900 mb-4">Comunidad</h4>
          <ul class="space-y-2 text-xs text-gray-500">
            <li><a href="#" class="hover:text-orange-500">Mascotas en adopción</a></li>
            <li><a href="#" class="hover:text-orange-500">Testimonios y reseñas</a></li>
            <li><a href="#" class="hover:text-orange-500">Hogares temporales</a></li>
          </ul>
        </div>

        <!-- Columna 3: Organizaciones -->
        <div>
          <h4 class="text-sm font-bold text-gray-900 mb-4">Organizaciones</h4>
          <ul class="space-y-2 text-xs text-gray-500">
            <li><a href="#" class="hover:text-orange-500">Portal de Refugios</a></li>
            <li><a href="#" class="hover:text-orange-500">Protocolo veterinario</a></li>
            <li><a href="#" class="hover:text-orange-500">Guía de verificación</a></li>
          </ul>
        </div>

        <!-- Columna 4: Newsletter -->
        <div>
          <h4 class="text-sm font-bold text-gray-900 mb-4">Boletín de Rescate</h4>
          <p class="text-xs text-gray-500 mb-4">Recibe alertas de adopciones urgentes y consejos de cuidado. Sin spam.</p>
          <form class="flex flex-col gap-2">
            <input type="email" placeholder="tucorreo.com" class="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500" />
            <button type="button" class="bg-orange-700 hover:bg-orange-800 text-white text-sm font-medium py-2 rounded-lg transition-colors">Suscribirme</button>
          </form>
        </div>

      </div>

      <!-- Línea inferior -->
      <div class="border-t border-gray-200 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p class="text-xs text-gray-400">© 2024 Patitas PWA. Red de Adopción y Rescate Consciente. Hecho con amor animal.</p>
        <div class="flex gap-4 text-xs text-gray-500">
          <a href="#" class="hover:text-gray-900">Privacidad</a>
          <a href="#" class="hover:text-gray-900">Términos</a>
          <a href="#" class="hover:text-gray-900">Mapa del sitio</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
</script>