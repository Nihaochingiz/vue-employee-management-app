import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'

const EmployeeList = () => import('./views/EmployeeList.vue')
const EmployeeDetail = () => import('./views/EmployeeDetail.vue')

const routes = [
  { path: '/', name: 'Home', component: EmployeeList },
  { path: '/employee', name: 'CreateEmployee', component: EmployeeDetail },
  { path: '/employee/:id', name: 'EditEmployee', component: EmployeeDetail, props: true }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

const app = createApp(App)
app.use(router)
app.mount('#app')