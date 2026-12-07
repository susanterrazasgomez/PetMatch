export class Mascota {
  constructor(datos) {
    this.id = datos.id || null
    this.nombre = datos.nombre || 'Sin nombre'
    this.imagen = datos.imagen || ''
    this.badge = datos.badge || ''
    this.colorBadge = datos.colorBadge || 'bg-gray-500'
    this.esNuevo = datos.esNuevo || false
    this.refugio = datos.refugio || ''
    this.match = datos.match || 0
    this.edad = datos.edad || ''
    this.raza = datos.raza || ''
    this.sexo = datos.sexo || ''
    this.caracteristica1 = datos.caracteristica1 || ''
    this.caracteristica2 = datos.caracteristica2 || ''
    this.caracteristica3 = datos.caracteristica3 || ''
    this.descripcion = datos.descripcion || ''
  }
}