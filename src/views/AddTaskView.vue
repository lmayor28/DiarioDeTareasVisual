<template>
  <div class="add-task-view form-container">
    <h2>Nueva Tarea Visual</h2>

    <!-- Vista Previa de la Cámara -->
    <div class="image-preview">
      <img v-if="photoUrl" :src="photoUrl" alt="Vista previa de la tarea" />
      <span v-else>Toca el botón para tomar una foto</span>
    </div>

    <!-- Botón de la Cámara -->
    <button @click="takePicture" class="button button-secondary">Tomar Foto</button>

    <form @submit.prevent="handleSubmit" class="task-form">
      <div class="form-group">
        <label for="title">Título de la Tarea</label>
        <input id="title" type="text" v-model="title" class="form-input" required />
      </div>

      <div class="form-group">
        <label for="reminder">Recordatorio (en segundos)</label>
        <input
          id="reminder"
          type="number"
          v-model.number="reminderSeconds"
          class="form-input"
          min="1"
        />
      </div>

      <button type="submit" class="button">Guardar Tarea</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTaskStore } from '../stores/taskStore'
// Importamos TODOS nuestros composables
import { useCamera } from '../composables/useCamera'
import { useNotifications } from '../composables/useNotifications'
import { useDialogs } from '../composables/useDialogs'

// --- Inicialización ---
const router = useRouter()
const taskStore = useTaskStore()

// Obtenemos las herramientas de nuestros composables
const { photoUrl, takePicture } = useCamera()
const { scheduleNotification } = useNotifications()
const { simpleAlert } = useDialogs()

// --- Estado Local del Formulario ---
const title = ref('')
const reminderSeconds = ref(30) // Default 30 segundos

/**
 * Lógica que se ejecuta al enviar el formulario
 */
async function handleSubmit() {
  // 1. Validar la entrada
  if (!title.value || !photoUrl.value) {
    await simpleAlert('Datos incompletos', 'Por favor, añade un título y una foto para la tarea.')
    return
  }

  // 2. Programar la notificación
  if (reminderSeconds.value > 0) {
    await scheduleNotification(
      'Recordatorio de Tarea',
      `¡No te olvides de "${title.value}"!`,
      reminderSeconds.value,
    )
  }

  // 3. Crear el objeto de la nueva tarea
  const newTask = {
    id: Date.now().toString(),
    title: title.value,
    imageUrl: photoUrl.value, // Usamos la foto de la cámara
  }

  // 4. Añadir la tarea al store de Pinia
  taskStore.addTask(newTask)

  // 5. Notificar al usuario y navegar a la home
  await simpleAlert('¡Éxito!', 'Tu nueva tarea ha sido creada.')
  router.push('/')
}
</script>

<style scoped>
.task-form {
  margin-top: 2rem;
}
.button-secondary {
  background-color: var(--text-secondary);
  margin-top: 1rem;
}
.button-secondary:hover {
  background-color: var(--text-color);
}
</style>
