import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AddTaskView from '../views/AddTaskView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/add',
    name: 'add-task',
    component: AddTaskView,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
