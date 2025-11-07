import { LocalNotifications } from '@capacitor/local-notifications'
import { useDialogs } from './useDialogs'

export function useNotifications() {
  const { simpleAlert } = useDialogs()

  /**
   * Verifica permisos y programa una notificación local
   */
  const scheduleNotification = async (title, body, seconds) => {
    try {
      // 1. Verificar si tenemos permiso
      let status = await LocalNotifications.checkPermissions()

      // 2. Si no, pedirlo
      if (status.display !== 'granted') {
        status = await LocalNotifications.requestPermissions()
      }

      // 3. Si finalmente tenemos permiso...
      if (status.display === 'granted') {
        await LocalNotifications.schedule({
          notifications: [
            {
              title: title,
              body: body,
              id: Math.floor(Math.random() * 1000), // ID aleatorio
              // Programar la notificación para 'X' segundos en el futuro
              schedule: {
                at: new Date(Date.now() + 1000 * seconds),
              },
              sound: null,
              smallIcon: 'res://drawable/ic_launcher', // Icono de la app (Android)
            },
          ],
        })
      } else {
        await simpleAlert('Permiso Denegado', 'No podemos enviar notificaciones sin tu permiso.')
      }
    } catch (e) {
      console.error('Error al programar notificación', e)
    }
  }

  // Exponemos la función
  return {
    scheduleNotification,
  }
}
