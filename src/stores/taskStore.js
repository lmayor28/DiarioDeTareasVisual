import { ref } from 'vue'
import { defineStore } from 'pinia'
import { Preferences } from '@capacitor/preferences' // API de Almacenamiento Nativo

// ID único del store
export const useTaskStore = defineStore('tasks', () => {
  // --- STATE ---
  // La lista de tareas será un ref
  const tasks = ref([])

  // Clave para guardar en Preferences
  const STORAGE_KEY = 'my-visual-tasks'

  // --- ACTIONS ---

  /**
   * Carga las tareas desde el almacenamiento nativo.
   * Se debe llamar cuando la app se inicia.
   */
  async function loadTasks() {
    try {
      const { value } = await Preferences.get({ key: STORAGE_KEY })
      if (value) {
        tasks.value = JSON.parse(value)
      }
    } catch (e) {
      console.error('Error al cargar tareas', e)
    }
  }

  /**
   * Guarda la lista actual de tareas en el almacenamiento nativo.
   * Se llama cada vez que se modifica la lista.
   */
  async function saveTasks() {
    try {
      await Preferences.set({
        key: STORAGE_KEY,
        value: JSON.stringify(tasks.value),
      })
    } catch (e) {
      console.error('Error al guardar tareas', e)
    }
  }

  /**
   * Añade una nueva tarea a la lista y la guarda.
   * @param {object} task - La nueva tarea a añadir
   */
  function addTask(task) {
    tasks.value.unshift(task) // unshift() añade al principio
    saveTasks() // Guarda la lista actualizada
  }

  /**
   * (Futura implementación) Elimina una tarea
   * @param {string} taskId - El ID de la tarea a eliminar
   */
  function removeTask(taskId) {
    tasks.value = tasks.value.filter((t) => t.id !== taskId)
    saveTasks()
  }

  // Exponemos el estado y las acciones
  return {
    tasks,
    loadTasks,
    addTask,
    removeTask,
  }
})
