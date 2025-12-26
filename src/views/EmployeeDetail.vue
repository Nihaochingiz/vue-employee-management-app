<template>
  <div class="employee-detail">
    <h2>{{ isEditMode ? 'Редактировать сотрудника' : 'Добавить нового сотрудника' }}</h2>
    
    <div class="form-container">
      <form @submit.prevent="saveEmployee" class="employee-form">
        <div class="form-row">
          <div class="form-group">
            <label>Фото URL:</label>
            <input v-model="employee.photo" type="text" placeholder="https://example.com/photo.jpg">
            <div class="photo-preview" v-if="employee.photo">
              <img :src="employee.photo" alt="Preview">
            </div>
            <small>Используйте ссылку на фото или оставьте пустым для фото по умолчанию</small>
          </div>
          
          <div class="personal-info">
            <div class="form-group">
              <label>Имя *:</label>
              <input v-model="employee.firstName" type="text" required>
            </div>
            
            <div class="form-group">
              <label>Фамилия *:</label>
              <input v-model="employee.lastName" type="text" required>
            </div>
            
            <div class="form-group">
              <label>Email *:</label>
              <input v-model="employee.email" type="email" required>
            </div>
            
            <div class="form-group">
              <label>Телефон:</label>
              <input v-model="employee.phone" type="tel" placeholder="+7 (999) 123-45-67">
            </div>
          </div>
        </div>
        
        <div class="form-row">
          <div class="form-group">
            <label>Компания *:</label>
            <input v-model="employee.company" type="text" required>
          </div>
          
          <div class="form-group">
            <label>Должность *:</label>
            <input v-model="employee.position" type="text" required>
          </div>
          
          <div class="form-group">
            <label>Отдел:</label>
            <select v-model="employee.department">
              <option value="">Выберите отдел</option>
              <option value="Разработка">Разработка</option>
              <option value="Дизайн">Дизайн</option>
              <option value="Маркетинг">Маркетинг</option>
              <option value="Продажи">Продажи</option>
              <option value="Поддержка">Поддержка</option>
              <option value="HR">HR</option>
              <option value="Финансы">Финансы</option>
              <option value="Администрация">Администрация</option>
            </select>
          </div>
        </div>
        
        <div class="form-row">
          <div class="form-group">
            <label>Зарплата (руб.):</label>
            <input v-model.number="employee.salary" type="number" min="0" step="1000">
          </div>
          
          <div class="form-group">
            <label>Дата приема:</label>
            <input v-model="employee.hireDate" type="date">
          </div>
          
          <div class="form-group">
            <label>Статус:</label>
            <select v-model="employee.status">
              <option value="active">Активен</option>
              <option value="vacation">В отпуске</option>
              <option value="sick">На больничном</option>
              <option value="inactive">Неактивен</option>
            </select>
          </div>
        </div>
        
        <div class="form-group full-width">
          <label>О сотруднике:</label>
          <textarea v-model="employee.notes" rows="4" placeholder="Дополнительная информация..."></textarea>
        </div>
        
        <div class="form-actions">
          <button type="submit" class="btn btn-primary">
            {{ isEditMode ? 'Сохранить изменения' : 'Добавить сотрудника' }}
          </button>
          <router-link to="/" class="btn">Отмена</router-link>
          <button v-if="isEditMode" type="button" @click="deleteEmployee" class="btn btn-danger">
            Удалить сотрудника
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

export default {
  name: 'EmployeeDetail',
  setup() {
    const route = useRoute()
    const router = useRouter()
    
    const employee = ref({
      id: null,
      firstName: '',
      lastName: '',
      company: '',
      position: '',
      email: '',
      phone: '',
      department: '',
      salary: 0,
      hireDate: new Date().toISOString().split('T')[0],
      photo: '',
      status: 'active',
      notes: ''
    })
    
    const isEditMode = computed(() => {
      return route.params.id !== undefined
    })
    
    const loadEmployee = () => {
      if (!isEditMode.value) return
      
      const employees = JSON.parse(localStorage.getItem('employees') || '[]')
      const found = employees.find(emp => emp.id === parseInt(route.params.id))
      if (found) {
        employee.value = { ...found }
      }
    }
    
    const saveEmployee = () => {
      let employees = JSON.parse(localStorage.getItem('employees') || '[]')
      
      if (isEditMode.value) {
        // Редактирование существующего
        const index = employees.findIndex(emp => emp.id === employee.value.id)
        if (index !== -1) {
          employees[index] = { ...employee.value }
        }
      } else {
        // Создание нового
        const newId = employees.length > 0 
          ? Math.max(...employees.map(emp => emp.id)) + 1 
          : 1
        
        employee.value.id = newId
        employees.push({ ...employee.value })
      }
      
      localStorage.setItem('employees', JSON.stringify(employees))
      alert('Сотрудник сохранен!')
      router.push('/')
    }
    
    const deleteEmployee = () => {
      if (confirm('Вы уверены, что хотите удалить этого сотрудника?')) {
        let employees = JSON.parse(localStorage.getItem('employees') || '[]')
        employees = employees.filter(emp => emp.id !== parseInt(route.params.id))
        localStorage.setItem('employees', JSON.stringify(employees))
        alert('Сотрудник удален!')
        router.push('/')
      }
    }
    
    onMounted(() => {
      loadEmployee()
    })
    
    return {
      employee,
      isEditMode,
      saveEmployee,
      deleteEmployee
    }
  }
}
</script>

<style scoped>
.form-container {
  background: white;
  border-radius: 10px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.employee-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-row {
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.personal-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-group {
  flex: 1;
  min-width: 200px;
}

.form-group.full-width {
  flex: 0 0 100%;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #4a5568;
}

input, select, textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 1rem;
  transition: border-color 0.3s;
}

input:focus, select:focus, textarea:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.photo-preview {
  margin-top: 1rem;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  overflow: hidden;
}

.photo-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

small {
  display: block;
  margin-top: 0.5rem;
  color: #718096;
  font-size: 0.85rem;
}

.form-actions {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #e2e8f0;
}
</style>