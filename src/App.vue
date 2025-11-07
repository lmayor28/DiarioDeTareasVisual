<template>
  <AppHeader />
  <main>
    <router-view />
  </main>
</template>

<script setup>
import { onMounted } from 'vue'
import AppHeader from './components/AppHeader.vue'
import { useTaskStore } from './stores/taskStore'

// Cargamos las tareas guardadas tan pronto como la app se inicia
const taskStore = useTaskStore()
onMounted(() => {
  taskStore.loadTasks()
})
</script>
