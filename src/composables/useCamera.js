import { ref } from 'vue'
import { Camera, CameraResultType } from '@capacitor/camera'
import { useDialogs } from './useDialogs'

export function useCamera() {
  const { simpleAlert } = useDialogs()

  // Estado reactivo para almacenar la URL de la foto
  const photoUrl = ref(null)

  /**
   * Lógica para tomar una foto (ahora simplificada)
   */
  const takePicture = async () => {
    try {
      // 2. Eliminamos toda la lógica manual de "checkPermissions" y "requestPermissions".
      // Simplemente llamamos a getPhoto().
      // ¡Capacitor (y el navegador) pedirán permiso automáticamente si es necesario!
      const photo = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,

        // 1. Pedimos los datos de la imagen como Base64
        resultType: CameraResultType.Base64,
      })

      photoUrl.value = `data:image/jpeg;base64,${photo.base64String}`
    } catch (e) {
      // 3. Si el usuario deniega el permiso, 'getPhoto' lanzará un error.
      // Lo capturamos aquí.
      if (e.message.includes('permission')) {
        await simpleAlert('Permiso Denegado', 'No podemos tomar fotos sin tu permiso.')
      } else {
        // Captura otros errores (ej. el usuario cerró la cámara)
        console.warn('Error al usar la cámara', e)
        // No mostramos alerta si el usuario simplemente cancela
      }
    }
  }

  // Exponemos el estado y la función
  return {
    photoUrl,
    takePicture,
  }
}
