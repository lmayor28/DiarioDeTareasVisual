<template>
  <div class="task-card">
    <img v-if="task.imageUrl" :src="task.imageUrl" alt="Foto de la tarea" />
    <!-- Placeholder si no hay imagen -->
    <img v-else src="https://placehold.co/300x200/e0e0e0/777?text=Sin+Imagen" alt="Sin imagen" />

    <div class="task-card-content">
      <h3>{{ task.title }}</h3>
      <!-- Podríamos añadir un botón de eliminar aquí -->
    </div>
  </div>
</template>

<script setup>
defineProps({
  task: {
    type: Object,
    required: true,
  },
})
</script>
