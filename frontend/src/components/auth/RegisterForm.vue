<template>
  <div class="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 w-full max-w-2xl mx-auto">
    
    <!-- Cabecera -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
      <div>
        <div class="flex items-center gap-2 text-xs font-bold text-teal-700 mb-2 uppercase tracking-wider">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          Comunidad de Adopción Consciente
        </div>
        <h2 class="text-3xl font-bold text-gray-900 mb-1">Comienza tu viaje con Patitas</h2>
        <p class="text-sm text-gray-500">Crea tu cuenta en segundos, personaliza tus preferencias y encuentra a tu compañero ideal.</p>
      </div>
      
      <!-- Pasos -->
      <div class="flex items-center gap-2 text-xs font-medium bg-gray-50 rounded-full p-1 border border-gray-200">
        <span class="bg-white shadow-sm px-3 py-1.5 rounded-full text-orange-600 flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" /></svg>
          Datos de Cuenta
        </span>
        <span class="text-gray-400 px-2">2. Preferencias</span>
        <span class="text-gray-400 px-2">3. Ubicación</span>
      </div>
    </div>

    <!-- Botón Google -->
    <button class="w-full flex items-center justify-center gap-2 border border-gray-300 rounded-lg py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors mb-6">
      <svg class="h-5 w-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/><path d="M1 1h22v22H1z" fill="none"/></svg>
      Regístrate con Google de forma inmediata
    </button>

    <div class="flex items-center gap-4 mb-6">
      <div class="h-px bg-gray-200 flex-1"></div>
      <span class="text-xs text-gray-400">O completa tus datos</span>
      <div class="h-px bg-gray-200 flex-1"></div>
    </div>

    <!-- Formulario -->
    <form @submit.prevent="manejarRegistro" class="space-y-4">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <!-- Nombre -->
        <div class="md:col-span-2">
          <label class="block text-xs font-medium text-gray-700 mb-1">Nombre y Apellidos</label>
          <div class="relative">
            <span class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            </span>
            <input v-model="nombre" type="text" placeholder="Ej. Camila Morales Salazar" class="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" required />
          </div>
        </div>

        <!-- Correo -->
        <div>
          <label class="block text-xs font-medium text-gray-700 mb-1">Correo Electrónico</label>
          <div class="relative">
            <span class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            </span>
            <input v-model="correo" type="email" placeholder="tu@correo.com" class="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" required />
          </div>
        </div>

        <!-- WhatsApp -->
        <div>
          <label class="block text-xs font-medium text-gray-700 mb-1">WhatsApp de Contacto</label>
          <div class="relative flex">
            <span class="inline-flex items-center px-3 border border-r-0 border-gray-200 bg-gray-100 text-gray-500 text-xs rounded-l-lg">
              🇵🇪 +51
            </span>
            <input v-model="telefono" type="tel" placeholder="123 456 789" class="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-r-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" required />
          </div>
        </div>

        <!-- Contraseña -->
        <div>
          <label class="block text-xs font-medium text-gray-700 mb-1">Contraseña</label>
          <div class="relative">
            <span class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
            </span>
            <input v-model="contrasena" type="password" placeholder="AdopciónFeliz2024" class="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" required />
          </div>
          <!-- Barra de fuerza (simulada) -->
          <div class="flex gap-1 mt-1">
            <div class="h-1 flex-1 bg-green-500 rounded-full"></div>
            <div class="h-1 flex-1 bg-green-500 rounded-full"></div>
            <div class="h-1 flex-1 bg-green-500 rounded-full"></div>
            <div class="h-1 flex-1 bg-gray-200 rounded-full"></div>
          </div>
          <p class="text-[10px] text-gray-400 mt-1">Nivel 3 de seguridad: Alta</p>
        </div>

        <!-- Confirmar Contraseña -->
        <div>
          <label class="block text-xs font-medium text-gray-700 mb-1">Repite tu Contraseña</label>
          <div class="relative">
            <span class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
            </span>
            <input v-model="confirmarContrasena" type="password" placeholder="AdopciónFeliz2024" class="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" required />
          </div>
        </div>
      </div>

      <!-- Términos -->
      <div class="flex items-start gap-2 mt-4">
        <input type="checkbox" v-model="aceptaTerminos" class="mt-0.5 rounded border-gray-300 text-orange-600 focus:ring-orange-500" required />
        <p class="text-xs text-gray-500">
          Acepto el <a href="#" class="text-orange-600 hover:underline">Acuerdo de Adopción Responsable</a>, los términos de servicio de la Red Patitas y el protocolo de seguimiento post-adopción de la comunidad.
        </p>
      </div>
      <p class="text-[10px] text-gray-400 ml-5">Paso 1 de 2: Credenciales de acceso</p>

      <!-- Botón Continuar -->
      <div class="flex justify-end mt-6">
        <button type="submit" class="bg-orange-600 hover:bg-orange-700 text-white font-medium px-8 py-2.5 rounded-full text-sm transition-colors flex items-center justify-center gap-2">
          Continuar a Preferencias
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const nombre = ref('')
const correo = ref('')
const telefono = ref('')
const contrasena = ref('')
const confirmarContrasena = ref('')
const aceptaTerminos = ref(false)

const manejarRegistro = () => {
  console.log('Registro:', { nombre: nombre.value, correo: correo.value })
}
</script>