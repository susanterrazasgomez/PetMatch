<template>
  <div class="flex flex-col gap-6">
    
    <!-- 1. Tipo de Entidad -->
    <div class="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-sm font-bold text-gray-900 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
          Tipo de Entidad Rescatista
        </h2>
        <span class="bg-gray-100 text-gray-500 text-[10px] px-2 py-1 rounded-md">Obligatorio</span>
      </div>
      <p class="text-xs text-gray-500 mb-4">Selecciona el modelo operativo que mejor describa tu proyecto.</p>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div class="border-2 border-orange-500 bg-orange-50/30 rounded-xl p-4 cursor-pointer relative">
          <div class="flex items-center gap-2 mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
            <h3 class="text-sm font-bold text-gray-900">Refugio Físico / Albergue</h3>
          </div>
          <p class="text-xs text-gray-500">Espacio físico con caniles, gatitos o santuario propio.</p>
        </div>
        <div class="border border-gray-200 rounded-xl p-4 cursor-pointer hover:border-orange-500 transition-colors">
          <div class="flex items-center gap-2 mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 21v-4m14 4h6m-6-4a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            <h3 class="text-sm font-bold text-gray-900">Fundación / A.C. Registrada</h3>
          </div>
          <p class="text-xs text-gray-500">Asociación civil con personería jurídica.</p>
        </div>
        <div class="border border-gray-200 rounded-xl p-4 cursor-pointer hover:border-orange-500 transition-colors">
          <div class="flex items-center gap-2 mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            <h3 class="text-sm font-bold text-gray-900">Red de Hogares Temporales</h3>
          </div>
          <p class="text-xs text-gray-500">Colectivo voluntario operando mediante casas de acogida.</p>
        </div>
        <div class="border border-gray-200 rounded-xl p-4 cursor-pointer hover:border-orange-500 transition-colors">
          <div class="flex items-center gap-2 mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
            <h3 class="text-sm font-bold text-gray-900">Clínica Veterinaria Aliada</h3>
          </div>
          <p class="text-xs text-gray-500">Centro médico veterinario con programa activo de adopción.</p>
        </div>
      </div>
    </div>

    <!-- 2. Identidad Institucional -->
    <div class="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
      <h2 class="text-sm font-bold text-gray-900 flex items-center gap-2 mb-1">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
        Identidad Institucional y Representación
      </h2>
      <p class="text-xs text-gray-500 mb-6">Información oficial para validar tu personería jurídica.</p>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="md:col-span-2">
          <label class="block text-xs font-medium text-gray-700 mb-1">Nombre Oficial de la Organización / Refugio *</label>
          <input type="text" placeholder="Ej: Fundación Huellitas con Amor A.C." class="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
        </div>
        <div>
          <label class="block text-xs font-medium text-gray-700 mb-1">RFC / NIF / Identificación Fiscal o Registro *</label>
          <input type="text" placeholder="Ej: FJH190824 ABC" class="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
        </div>
        <div>
          <label class="block text-xs font-medium text-gray-700 mb-1">Representante Legal / Encargado(a) *</label>
          <input type="text" placeholder="Ej: Dra. Marina Valdés - Directora" class="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
        </div>
        <div>
          <label class="block text-xs font-medium text-gray-700 mb-1">Correo Electrónico Institucional *</label>
          <input type="email" placeholder="contacto@huellitasconamor.org" class="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
        </div>
        <div>
          <label class="block text-xs font-medium text-gray-700 mb-1">Teléfono / WhatsApp Oficial de Adopciones *</label>
          <input type="tel" placeholder="+52 55 1234 5678" class="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
        </div>
      </div>
    </div>

    <!-- 3. Sede Física -->
    <div class="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
      <h2 class="text-sm font-bold text-gray-900 flex items-center gap-2 mb-1">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
        Sede Física y Capacidad de Rescate
      </h2>
      <p class="text-xs text-gray-500 mb-6">Para verificar la cobertura en tu área de influencia geográfica.</p>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label class="block text-xs font-medium text-gray-700 mb-1">Ciudad / Municipio *</label>
          <input type="text" placeholder="Ej: Guadalajara" class="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
        </div>
        <div>
          <label class="block text-xs font-medium text-gray-700 mb-1">Estado / Provincia *</label>
          <input type="text" placeholder="Ej: Jalisco" class="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
        </div>
        <div class="md:col-span-2">
          <label class="block text-xs font-medium text-gray-700 mb-1">Zona Cobertura Rescates</label>
          <input type="text" placeholder="Ej: Área Metropolitana y alrededores" class="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
        </div>
        <div class="md:col-span-2">
          <label class="block text-xs font-medium text-gray-700 mb-1">Dirección de la Sede / Punto de Adopción *</label>
          <input type="text" placeholder="Calle, Número, Colonia y Código Postal (tu ubicación exacta puede permanecer privada por seguridad)" class="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-100">
        <div>
          <label class="block text-xs font-medium text-gray-700 mb-2">Especies que rescatan:</label>
          <div class="space-y-2">
            <label class="flex items-center gap-2 text-sm text-gray-700"><input type="checkbox" checked class="rounded text-teal-600" /> 🐶 Caninos (Perros)</label>
            <label class="flex items-center gap-2 text-sm text-gray-700"><input type="checkbox" checked class="rounded text-teal-600" /> 🐱 Felinos (Gatos)</label>
            <label class="flex items-center gap-2 text-sm text-gray-700"><input type="checkbox" class="rounded text-teal-600" /> 🐰 Pequeños animales</label>
          </div>
        </div>
        <div>
          <label class="block text-xs font-medium text-gray-700 mb-1 flex justify-between">
            Capacidad de Alojamiento: 
            <span class="text-orange-600 font-bold">45 animales</span>
          </label>
          <input type="range" min="1" max="250" value="45" class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-600 mt-2" />
          <div class="flex justify-between text-[10px] text-gray-400 mt-1">
            <span>1</span><span>100</span><span>250+</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 4. Evidencias -->
    <div class="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-sm font-bold text-gray-900 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
          Evidencias y Verificación de Autenticidad
        </h2>
        <span class="text-xs text-gray-400 flex items-center gap-1"><svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg> Encriptado SSL</span>
      </div>

      <div class="space-y-6">
        <!-- Archivo 1 -->
        <div>
          <p class="text-xs text-gray-700 mb-2">1. Acta Constitutiva, Registro de Donataria o Carta de Acreditación *</p>
          <div class="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-orange-400 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
            <p class="text-sm font-bold text-gray-700">Arrastra tu documento o haz clic aquí</p>
            <p class="text-[10px] text-gray-400 mt-1">Formatos permitidos: PDF, JPG, PNG (Máx 5MB)</p>
            <button class="text-xs text-orange-600 font-medium mt-2 hover:underline">Seleccionar archivo oficial...</button>
          </div>
        </div>

        <!-- Archivo 2 -->
        <div>
          <p class="text-xs text-gray-700 mb-2">2. Fotografías de las Instalaciones / Protocolos Sanitarios *</p>
          <div class="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-gray-400 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            <p class="text-sm font-bold text-gray-700">Sube de 2 a 5 fotos de áreas comunes, caniles o atención</p>
            <p class="text-[10px] text-gray-400 mt-1">JPG, PNG o WEBP hasta 10MB</p>
            <button class="text-xs text-teal-600 font-medium mt-2 hover:underline">Adjuntar fotografías...</button>
          </div>
        </div>

        <!-- Redes -->
        <div>
          <p class="text-xs text-gray-700 mb-2">3. Enlace a Redes Sociales Oficiales Activas o Sitio Web</p>
          <input type="text" placeholder="https://instagram.com/tu_refugio o https://facebook.com/tu_refugio" class="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
        </div>

        <!-- Acuerdo -->
        <div class="bg-teal-50 rounded-xl p-4 flex gap-3 items-start">
          <input type="checkbox" class="mt-0.5 rounded border-teal-300 text-teal-600 focus:ring-teal-500" />
          <p class="text-[10px] text-teal-800">
            <strong class="font-bold">Compromiso Ético Patitas:</strong> Declaro bajo protesta de decir verdad que toda la información aportada es fidedigna y me comprometo a cumplir estrictamente el <a href="#" class="underline font-medium">Protocolo de Bienestar, Cuidados Preventivos y Política de No Eutanasia</a> de la Red Patitas PWA.
          </p>
        </div>

        <!-- Botón Final -->
        <div class="flex flex-col md:flex-row items-center justify-between pt-6 gap-4">
          <a href="#" class="text-xs text-gray-500 flex items-center gap-1 hover:text-gray-900">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            ¿Ya eres un refugio registrado? <strong class="font-bold">Iniciar Sesión</strong>
          </a>
          <button class="w-full md:w-auto bg-[#8b3a0d] hover:bg-[#6d2d0a] text-white font-medium px-8 py-3 rounded-full text-sm transition-colors flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            Enviar Solicitud de Acreditación
          </button>
        </div>
      </div>
    </div>

  </div>
</template>