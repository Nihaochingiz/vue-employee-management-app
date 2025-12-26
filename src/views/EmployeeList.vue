<template>
  <div class="employee-list">
    <div class="header">
      <h2>Список сотрудников</h2>
      <router-link to="/employee" class="btn btn-primary">
        + Добавить нового сотрудника
      </router-link>
    </div>
    
    <div v-if="employees.length === 0" class="empty-state">
      <p>Нет сотрудников. Добавьте первого!</p>
    </div>
    
    <div class="employees-grid">
      <div v-for="employee in employees" :key="employee.id" class="employee-card">
        <div class="employee-avatar">
          <img :src="employee.photo || 'https://via.placeholder.com/150'" :alt="employee.firstName">
        </div>
        <div class="employee-info">
          <h3>{{ employee.firstName }} {{ employee.lastName }}</h3>
          <p class="position">{{ employee.position }}</p>
          <p class="company">{{ employee.company }}</p>
          <div class="employee-meta">
            <span>📧 {{ employee.email }}</span>
            <span>📱 {{ employee.phone }}</span>
          </div>
          <div class="employee-status">
            <span :class="['status-badge', employee.status || 'active']">
              {{ getStatusText(employee.status) }}
            </span>
          </div>
        </div>
        <div class="employee-actions">
          <router-link :to="'/employee/' + employee.id" class="btn btn-edit">
            Редактировать
          </router-link>
          <button @click="deleteEmployee(employee.id)" class="btn btn-danger">
            Удалить
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'

export default {
  name: 'EmployeeList',
  setup() {
    const employees = ref([])
    
    const loadEmployees = () => {
      const saved = localStorage.getItem('employees')
      if (saved) {
        employees.value = JSON.parse(saved)
      } else {
        // Начальные данные
        employees.value = [
          {
            id: 1,
            firstName: 'Иван',
            lastName: 'Петров',
            company: 'TechCorp',
            position: 'Frontend Developer',
            email: 'ivan@techcorp.com',
            phone: '+7 (999) 123-45-67',
            department: 'Разработка',
            salary: 120000,
            hireDate: '2022-03-15',
            photo: 'https://randomuser.me/api/portraits/men/32.jpg',
            status: 'active'
          },
          {
            id: 2,
            firstName: 'Мария',
            lastName: 'Сидорова',
            company: 'DesignStudio',
            position: 'UI/UX Designer',
            email: 'maria@designstudio.com',
            phone: '+7 (999) 987-65-43',
            department: 'Дизайн',
            salary: 100000,
            hireDate: '2021-08-22',
            photo: 'https://randomuser.me/api/portraits/women/44.jpg',
            status: 'active'
          }
        ]
        saveEmployees()
      }
    }
    
    const saveEmployees = () => {
      localStorage.setItem('employees', JSON.stringify(employees.value))
    }
    
    const deleteEmployee = (id) => {
      if (confirm('Вы уверены, что хотите удалить этого сотрудника?')) {
        employees.value = employees.value.filter(emp => emp.id !== id)
        saveEmployees()
      }
    }
    
    const getStatusText = (status) => {
      const statusMap = {
        active: 'Активен',
        vacation: 'В отпуске',
        sick: 'На больничном',
        inactive: 'Неактивен'
      }
      return statusMap[status] || 'Активен'
    }
    
    onMounted(() => {
      loadEmployees()
    })
    
    return {
      employees,
      loadEmployees,
      deleteEmployee,
      getStatusText
    }
  }
}
</script>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.empty-state {
  text-align: center;
  padding: 3rem;
  background: white;
  border-radius: 10px;
  color: #718096;
}

.employees-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 1.5rem;
}

.employee-card {
  background: white;
  border-radius: 10px;
  padding: 1.5rem;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  transition: transform 0.3s;
  display: flex;
  flex-direction: column;
}

.employee-card:hover {
  transform: translateY(-5px);
}

.employee-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  overflow: hidden;
  margin-bottom: 1rem;
}

.employee-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.employee-info {
  flex: 1;
}

.employee-info h3 {
  margin-bottom: 0.5rem;
  color: #2d3748;
}

.position {
  color: #667eea;
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.company {
  color: #718096;
  margin-bottom: 1rem;
}

.employee-meta {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1rem;
  font-size: 0.9rem;
}

.employee-status {
  margin-top: 1rem;
}

.status-badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
}

.status-badge.active {
  background-color: #c6f6d5;
  color: #22543d;
}

.status-badge.vacation {
  background-color: #fed7d7;
  color: #742a2a;
}

.status-badge.sick {
  background-color: #feebc8;
  color: #744210;
}

.status-badge.inactive {
  background-color: #e2e8f0;
  color: #4a5568;
}

.employee-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
}
</style>