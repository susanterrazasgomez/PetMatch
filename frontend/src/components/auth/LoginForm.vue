<template>
  <div class="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 w-full max-w-md mx-auto">
    
    <!-- Cabecera -->
    <div class="flex items-center justify-between mb-6">
      <span class="bg-red-50 text-red-600 text-[10px] font-bold px-2 py-1 rounded-md flex items-center gap-1">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
        ACCESO SEGURO
      </span>
      <span class="text-xs text-gray-500 font-medium">12.4K PWA</span>
    </div>

    <h2 class="text-3xl font-bold text-gray-900 mb-2">¡Hola de nuevo! 🐾</h2>
    <p class="text-sm text-gray-500 mb-8">Ingresa a tu cuenta para continuar tus solicitudes de adopción o gestionar tus rescatados.</p>

    <!-- Botón Google -->
    <button class="w-full flex items-center justify-center gap-2 border border-gray-300 rounded-lg py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors mb-6">
      <svg class="h-5 w-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/><path d="M1 1h22v22H1z" fill="none"/></svg>
      Continuar con Google
    </button>

    <div class="flex items-center gap-4 mb-6">
      <div class="h-px bg-gray-200 flex-1"></div>
      <span class="text-xs text-gray-400">O ingresa con tu cuenta</span>
      <div class="h-px bg-gray-200 flex-1"></div>
    </div>

    <!-- Formulario -->
    <form @submit.prevent="manejarLogin" class="space-y-4">
      <div>
        <label class="block text-xs font-medium text-gray-700 mb-1">Correo electrónico o usuario</label>
        <div class="relative">
          <span class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" /></svg>
          </span>
          <input 
            v-model="correo" 
            type="text" 
            placeholder="ejemplo@correo.com" 
            class="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            required
          />
        </div>
      </div>

      <div>
        <div class="flex justify-between items-center mb-1">
          <label class="block text-xs font-medium text-gray-700">Contraseña</label>
          <a href="#" class="text-xs text-orange-600 hover:underline">¿Olvidaste tu contraseña?</a>
        </div>
        <div class="relative">
          <span class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
          </span>
          <input 
            v-model="contrasena" 
            :type="mostrarContrasena ? 'text' : 'password'" 
            placeholder="••••••••" 
            class="w-full pl-10 pr-10 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            required
          />
          <button type="button" @click="mostrarContrasena = !mostrarContrasena" class="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
          </button>
        </div>
      </div>

      <div class="flex items-center justify-between py-2">
        <label class="flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
          <input type="checkbox" v-model="recordarme" class="rounded border-gray-300 text-orange-600 focus:ring-orange-500" />
          Recordarme en este equipo
        </label>
        <a href="#" class="text-xs text-gray-500 flex items-center gap-1 hover:text-gray-700">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
          Sesión oficial
        </a>
      </div>

      <button type="submit" class="w-full bg-[#8b3a0d] hover:bg-[#6d2d0a] text-white font-medium py-2.5 rounded-lg text-sm transition-colors flex items-center justify-center gap-2">
        Iniciar Sesión
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
      </button>
    </form>

    <div class="mt-6 text-center">
<p class="text-xs text-gray-600 mb-2">
  ¿Aún no tienes cuenta? 
  <RouterLink to="/registro" class="font-bold text-orange-600 hover:underline">
    Regístrate para adoptar
  </RouterLink>
</p>
      <p class="text-[10px] text-gray-400 flex items-center justify-center gap-1">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        Protegido con biometría opcional al habilitar el acceso rápido en tu PWA
      </p>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'

const correo = ref('')
const contrasena = ref('')
const recordarme = ref(false)
const mostrarContrasena = ref(false)

const manejarLogin = () => {
  // Aquí irá la lógica de autenticación más adelante
  console.log('Login con:', correo.value, 'Recordar:', recordarme.value)
}
</script>