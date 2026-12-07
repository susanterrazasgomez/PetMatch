import { Mascota } from '@/models/Mascota'
import { mascotasDB } from './mockData'

export const obtenerMascotas = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const mascotas = mascotasDB.map(datos => new Mascota(datos))
      resolve(mascotas)
    }, 500)
  })
}