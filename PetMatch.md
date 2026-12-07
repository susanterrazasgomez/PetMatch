# Contexto del Proyecto: PetMatch PWA

## Descripción General

PetMatch es una PWA (Progressive Web App) para la adopción y matching de mascotas. Los usuarios podrán explorar mascotas disponibles, dar "like"/"match" (similar a apps de citas) y gestionar procesos de adopción.

Estado actual: solo configuracion del frontend, el objetivo es desarrollar el frontend funcional que posteriormente pueda integrarse con su backend

---

## Estructura del Proyecto
PetMatch/ ← raíz del monorepo
├── frontend/ ← proyecto Vue (aquí se trabaja ahora)
│ ├── public/ ← assets estáticos (iconos PWA pendientes)
│ ├── src/
│ │ ├── assets/
│ │ ├── components/
│ │ ├── controllers/ ← (por crear) composables / lógica intermedia
│ │ ├── models/ ← (por crear) estructuras de datos y validaciones
│ │ ├── router/
│ │ ├── services/ ← (por crear) mocks y futuras llamadas a API
│ │ ├── stores/ ← Pinia (estado global)
│ │ ├── views/ ← páginas / vistas
│ │ ├── App.vue
│ │ └── main.js
│ ├── package.json
│ └── vite.config.js
└── backend/ ← (futuro, aún no existe)


---

## Stack Tecnológico

### Frontend
- Vue 3 (Composition API, `<script setup>`)
- JavaScript (sin TypeScript)
- Vite (build tool y dev server)
- Tailwind CSS (vía `@tailwindcss/vite`)
- Vue Router (SPA)
- Pinia (gestión de estado)
- ESLint + Prettier (calidad y formato de código)
- vite-plugin-pwa (soporte PWA, manifest y service worker)

### Backend (futuro)
- JavaScript — framework por definir (Node.js)

### No incluido (por ahora)
- Tests unitarios (Vitest) — se añadirán cuando haya lógica que testear.

---

## Arquitectura: MVC en Frontend

Se simula el patrón MVC dentro del frontend:

| Capa | Ubicación | Responsabilidad |
|------|-----------|-----------------|
| Model | `src/models/` | Estructuras de datos (`Mascota.js`, `Usuario.js`), validaciones, lógica de negocio pura |
| View | `src/views/` y `src/components/` | Componentes Vue, presentación |
| Controller | `src/controllers/` | Composables que median entre Views y Models/Services (ej. `useMascotaController.js`) |
| Service | `src/services/` | Llamadas a API. Actualmente: `mockService.js` con datos falsos |

Flujo esperado: View → Controller → Service (mock ahora, API después) → Model.

---

## Configuración PWA

Configurada en `frontend/vite.config.js` con `VitePWA`:

```javascript
VitePWA({
  registerType: 'autoUpdate',
  manifest: {
    name: 'Pet Matching PWA',
    short_name: 'PetMatch',
    description: 'Adopción y matching de mascotas',
    theme_color: '#ffffff',
    // icons: [] ← pendiente hasta tener logo definitivo
  }
})

## Reglas de Código

### Reglas predeterminadas
- Código limpio, legible y modular.
- Componentes Vue con `<script setup>` y Composition API.
- Estilos con utilidades de Tailwind (evitar CSS custom salvo necesidad).
- ESLint + Prettier activos (`npm run lint`, `npm run format`).
- Nombres de archivos y componentes en PascalCase (ej. `MascotaCard.vue`).
- Funciones y variables en camelCase.

### Regla adicional obligatoria

Todas las variables declaradas en el código deben estar español 

Ejemplos:
```javascript
const listaMascotas = []
const usuarioActual = ref(null)
const cargando = ref(false)
let indiceActual = 0

function obtenerMascotas() { ... }
function calcularCoincidencia(mascota) { ... }

evitar: 
const petList = []          // inglés
const currentUser = ref()   // inglés
const loading = ref(false)  // inglés ```

## Instrucciones para la IA
Tu papel: 
1. eres un desarrollador senior experto en desarrollo de pwa con las tecnologias mencionadas

Al generar código para este proyecto:

1. Respeta la arquitectura MVC: separa modelos, controladores y vistas.
2. Usa JavaScript puro, no TypeScript.
3. Todas las variables en español (regla obligatoria).
4. Usa Composition API con `<script setup>`.
5. Usa Tailwind para estilos; evita CSS custom innecesario.
6. Asume que no hay backend: usa `mockService.js` y datos falsos.
7. Mantén el código simple y modular; no sobre-ingenierices.
8. Comenta en español cuando aporte claridad.
9. Considera la PWA: la app debe funcionar offline con datos cacheados cuando sea posible.
10. Si algo no está claro, pregunta antes de asumir.
11. No supongas lógica de negocio: si el usuario no la especifica, pregunta o usa placeholders claramente marcados. No inventes reglas de matching, validaciones, flujos de adopción ni estructuras de datos asumiendo cómo deberían ser.

Al analizar el proyecto: 

1. A cada respuesta inicia con la palabra 'galletita'