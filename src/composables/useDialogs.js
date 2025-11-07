import { Dialog } from '@capacitor/dialog'

// Un composable simple para envolver la API de Diálogos
export function useDialogs() {
  /**
   * Muestra una alerta nativa simple
   */
  const simpleAlert = async (title, message) => {
    await Dialog.alert({
      title: title,
      message: message,
      buttonTitle: 'OK',
    })
  }

  /**
   * Muestra una confirmación nativa
   */
  const confirmAlert = async (title, message) => {
    const { value } = await Dialog.confirm({
      title: title,
      message: message,
      okButtonTitle: 'Sí',
      cancelButtonTitle: 'No',
    })
    return value // Devuelve true (sí) o false (no)
  }

  // Exponemos las funciones
  return {
    simpleAlert,
    confirmAlert,
  }
}
