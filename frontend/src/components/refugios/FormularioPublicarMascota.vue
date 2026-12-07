<template>
  <div class="flex flex-col gap-6 w-full max-w-[1100px] mx-auto">
    
    <!-- Cabecera de la página -->
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-2">
      <div>
        <div class="flex flex-wrap items-center gap-3 mb-2">
          <span class="text-[10px] font-bold text-gray-500 flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-gray-400"></span> BORRADOR: PUBLICACIÓN AUTOMÁTICA (PWA OFFLINE)</span>
          <span class="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded font-bold">CATÁLOGO PWA: 100% ONLINE</span>
        </div>
        <h1 class="text-3xl font-bold text-gray-900">Publicar Nueva Mascota en Adopción</h1>
        <p class="text-sm text-gray-500 mt-1">Registra datos, sube evidencias médicas, temperamento y requerimientos especiales.</p>
      </div>
      <div class="flex items-center gap-3">
        <button class="text-sm font-medium text-gray-600 bg-white border border-gray-200 px-4 py-2 rounded-full flex items-center gap-2 shadow-sm hover:bg-gray-50">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
          Vista Previa
        </button>
        <button class="bg-[#8b3a0d] text-white text-sm font-medium px-6 py-2 rounded-full flex items-center gap-2 shadow-sm hover:bg-[#6d2d0a]">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
          Publicar en Red
        </button>
      </div>
    </div>

    <!-- 1. Galería -->
    <div class="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
      <h2 class="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
        Galería
      </h2>
      <div class="flex flex-col md:flex-row gap-4">
        <div class="flex-1 border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-orange-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
          <p class="text-sm font-bold text-gray-700">Arrastra tus fotos o video aquí</p>
          <p class="text-[10px] text-gray-400 mt-1">Hasta 6 imágenes. JPG, PNG o MP4. (Máx 10MB)</p>
          <button class="text-xs text-orange-600 font-medium mt-3 hover:underline">Adjuntar archivos locales...</button>
        </div>
        <div class="grid grid-cols-2 gap-2 w-full md:w-64 shrink-0">
          <img src="https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" class="w-full h-24 object-cover rounded-lg" />
          <div class="w-full h-24 bg-gray-100 rounded-lg flex items-center justify-center text-xs text-gray-500 border border-gray-200">+ Añadir</div>
        </div>
      </div>
    </div>

    <!-- 2. Información Básica y Temperamento -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      
      <!-- Básica -->
      <div class="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h2 class="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 012-2h2a2 2 0 012 2v1" /></svg>
          Información Básica e Identificación
        </h2>
        <div class="space-y-4">
          <div>
            <label class="block text-xs font-medium text-gray-700 mb-1">Nombre de la Mascota *</label>
            <input type="text" placeholder="Ej: Simba" class="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
          </div>
          
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-medium text-gray-700 mb-1">Especie *</label>
              <div class="flex gap-2">
                <button class="flex-1 bg-orange-500 text-white text-xs font-medium py-2 rounded-lg">Perro</button>
                <button class="flex-1 bg-gray-100 text-gray-600 text-xs font-medium py-2 rounded-lg">Gato</button>
                <button class="flex-1 bg-gray-100 text-gray-600 text-xs font-medium py-2 rounded-lg">Otro</button>
              </div>
            </div>
            <div>
              <label class="block text-xs font-medium text-gray-700 mb-1">Sexo *</label>
              <div class="flex gap-2">
                <button class="flex-1 bg-gray-100 text-gray-600 text-xs font-medium py-2 rounded-lg">Macho</button>
                <button class="flex-1 bg-teal-100 text-teal-800 text-xs font-medium py-2 rounded-lg border border-teal-300">Hembra</button>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-medium text-gray-700 mb-1">Raza o Cruza *</label>
              <input type="text" placeholder="Mestizo/Labrador" class="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
            </div>
            <div>
              <label class="block text-xs font-medium text-gray-700 mb-1">Edad *</label>
              <div class="flex gap-2">
                <input type="number" placeholder="2" class="w-16 px-2 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none" />
                <span class="text-xs text-gray-500 flex items-center">Años</span>
                <input type="number" placeholder="6" class="w-16 px-2 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none" />
                <span class="text-xs text-gray-500 flex items-center">Meses</span>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-medium text-gray-700 mb-1">Tamaño de Adulto *</label>
              <div class="flex gap-2">
                <button class="flex-1 bg-teal-100 text-teal-800 border border-teal-300 text-xs font-medium py-2 rounded-lg">Pequeño</button>
                <button class="flex-1 bg-gray-100 text-gray-600 text-xs font-medium py-2 rounded-lg">Mediano</button>
                <button class="flex-1 bg-gray-100 text-gray-600 text-xs font-medium py-2 rounded-lg">Grande</button>
              </div>
            </div>
            <div>
              <label class="block text-xs font-medium text-gray-700 mb-1">Color y Señal Particular</label>
              <input type="text" placeholder="Marrón oscuro" class="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
            </div>
          </div>
          
          <div>
             <label class="block text-xs font-medium text-gray-700 mb-1">Microchip / Identificación Oficial</label>
             <input type="text" placeholder="Ej: 900123000012345" class="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
          </div>
        </div>
      </div>

      <!-- Temperamento -->
      <div class="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h2 class="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
          Temperamento y Energía
        </h2>
        <p class="text-xs text-gray-500 mb-4">Nivel de energía y comportamiento del peludito en el hogar.</p>
        
        <div class="space-y-5">
          <div>
            <label class="block text-xs font-medium text-gray-700 mb-1">Nivel de Energía</label>
            <div class="flex gap-2">
              <button class="flex-1 bg-gray-100 text-gray-600 text-xs font-medium py-2 rounded-lg">Tranquilo</button>
              <button class="flex-1 bg-orange-500 text-white text-xs font-medium py-2 rounded-lg shadow-sm">Moderado</button>
              <button class="flex-1 bg-gray-100 text-gray-600 text-xs font-medium py-2 rounded-lg">Muy Activo</button>
            </div>
          </div>
          <div>
            <label class="block text-xs font-medium text-gray-700 mb-1">Compatibilidad Social</label>
            <div class="space-y-2">
              <div class="flex justify-between items-center text-xs">
                <span class="text-gray-700">✓ Apto para niños pequeños</span>
                <button class="w-8 h-4 bg-teal-500 rounded-full relative"><span class="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full"></span></button>
              </div>
              <div class="flex justify-between items-center text-xs">
                <span class="text-gray-700">✓ Convive con perros y gatos</span>
                <button class="w-8 h-4 bg-teal-500 rounded-full relative"><span class="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full"></span></button>
              </div>
              <div class="flex justify-between items-center text-xs">
                <span class="text-gray-700">✓ Sociable con desconocidos</span>
                <button class="w-8 h-4 bg-teal-500 rounded-full relative"><span class="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full"></span></button>
              </div>
            </div>
          </div>
          <div>
            <label class="block text-xs font-medium text-gray-700 mb-2">Nivel de Energía (Etiquetas)</label>
            <div class="flex flex-wrap gap-2">
              <span class="bg-teal-100 text-teal-800 border border-teal-200 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">✓ Juguetón</span>
              <span class="bg-teal-100 text-teal-800 border border-teal-200 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">✓ Cariñoso</span>
              <span class="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-medium">Tranquilo</span>
              <span class="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-medium">Protector</span>
              <span class="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-medium">Tímido</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 3. Expediente Médico y Requisitos -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      
      <!-- Expediente -->
      <div class="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <div class="flex justify-between items-start mb-4">
          <h2 class="text-sm font-bold text-gray-900 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            Expediente Médico y Sanitario
          </h2>
          <span class="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded font-bold">100% Verificado</span>
        </div>
        <p class="text-xs text-gray-500 mb-4">Actualiza las vacunas o desparasitaciones.</p>
        
        <div class="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label class="block text-xs font-medium text-gray-700 mb-1">Esterilizado / Castrado</label>
            <select class="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none"><option>Completado</option><option>Pendiente</option></select>
          </div>
          <div>
            <label class="block text-xs font-medium text-gray-700 mb-1">Microchip</label>
            <select class="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none"><option>Completado</option><option>No aplica</option></select>
          </div>
        </div>

        <div class="space-y-3 mb-4 text-xs">
          <label class="flex items-center gap-2"><input type="checkbox" checked class="rounded text-teal-600" /> Desparasitación interna</label>
          <label class="flex items-center gap-2"><input type="checkbox" checked class="rounded text-teal-600" /> Plan sanitario completo</label>
          <label class="flex items-center gap-2"><input type="checkbox" checked class="rounded text-teal-600" /> Test Leucemia/Inmunodef.</label>
          <label class="flex items-center gap-2"><input type="checkbox" class="rounded text-teal-600" /> Requiere cuidados Especiales</label>
        </div>

        <div class="bg-gray-50 rounded-lg p-3 flex items-center justify-between border border-gray-200">
          <div>
            <p class="text-[10px] text-gray-500">Última Vacuna</p>
            <p class="text-xs font-bold text-gray-900 flex items-center gap-1"><svg class="h-3 w-3 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> Séxtuple, Rabia, Polivalente</p>
          </div>
          <button class="text-orange-600"><svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg></button>
        </div>
      </div>

      <!-- Requisitos -->
      <div class="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
        <h2 class="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          Criterios y Filtros de Match
        </h2>
        <p class="text-xs text-gray-500 mb-4">El algoritmo requiere un match mínimo del 80%.</p>
        
        <div class="mb-4">
          <label class="block text-xs font-medium text-gray-700 mb-2">Tipos de Hogar Deseados</label>
          <div class="flex flex-wrap gap-2">
            <span class="bg-teal-100 text-teal-800 border border-teal-200 px-3 py-1 rounded-full text-[10px] font-medium flex items-center gap-1">✓ Casa con patio pequeño</span>
            <span class="bg-gray-100 text-gray-600 border border-gray-200 px-3 py-1 rounded-full text-[10px] font-medium">Depto con balcón</span>
            <span class="bg-teal-100 text-teal-800 border border-teal-200 px-3 py-1 rounded-full text-[10px] font-medium flex items-center gap-1">✓ Casa con patio grande</span>
          </div>
        </div>

        <div class="space-y-3 text-xs">
          <label class="flex items-center gap-2"><input type="checkbox" checked class="rounded text-teal-600" /> Compromiso con Esterilización</label>
          <label class="flex items-center gap-2"><input type="checkbox" checked class="rounded text-teal-600" /> Seguimiento Semanal (Fotos y Vídeos)</label>
          <label class="flex items-center gap-2"><input type="checkbox" checked class="rounded text-teal-600" /> Acepto los Términos de Adopción Responsable</label>
        </div>

        <div class="mt-6">
          <label class="block text-xs font-medium text-gray-700 mb-2">Descripción Pública</label>
          <textarea rows="3" placeholder="Describe su personalidad, historia y por qué busca un hogar..." class="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"></textarea>
          <div class="flex justify-between text-[10px] text-gray-400 mt-1">
            <span>Caracteres: 0/500</span>
            <span>Mínimo 50 caracteres</span>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>