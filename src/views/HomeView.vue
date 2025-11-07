<template>
  <div class="home-view">
    <h1>Mis Tareas</h1>

    <div v-if="tasks.length === 0" class="empty-state">
      <p>No tienes tareas pendientes.</p>
      <router-link to="/add" class="button">¡Crea tu primera tarea!</router-link>
    </div>

    <div v-else class="task-grid">
      <TaskCard v-for="task in tasks" :key="task.id" :task="task" />
    </div>
  </div>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useTaskStore } from '../stores/taskStore'
import TaskCard from '../components/TaskCard.vue'

// Nos conectamos al store de Pinia
const taskStore = useTaskStore()

// Obtenemos la lista de tareas de forma reactiva
const { tasks } = storeToRefs(taskStore)
</script>

<style scoped>
.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  background-color: var(--surface-color);
  border-radius: 12px;
}
.empty-state p {
  font-size: 1.1rem;
  color: var(--text-secondary);
  margin-bottom: 1.5rem;
}
</style>
