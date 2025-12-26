<template>
  <div id="app">
    <nav class="navbar">
      <div class="container">
        <h1>📋 Управление сотрудниками</h1>
        <router-link to="/" class="nav-link">Список сотрудников</router-link>
        <router-link to="/employee" class="nav-link">Добавить сотрудника</router-link>
      </div>
    </nav>
    
    <main class="container">
      <router-view></router-view>
    </main>
    
    <footer class="footer">
      <div class="container">
        <p>Employee Manager v1.0</p>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>


<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f5f7fa;
  color: #333;
  line-height: 1.6;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.navbar {
  background: rgb(75, 87, 164);
  color: white;
  padding: 1.5rem 0;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.navbar h1 {
  display: inline-block;
  margin-right: 2rem;
}

.nav-link {
  color: white;
  text-decoration: none;
  margin-right: 1.5rem;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.nav-link:hover {
  background-color: rgba(255,255,255,0.1);
}

.footer {
  background: rgb(75, 87, 164);
  color: #cbd5e0;
  text-align: center;
  padding: 1.5rem 0;
  margin-top: 3rem;
}

.btn {
  display: inline-block;
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s;
  text-decoration: none;
}

.btn-primary {
  background-color: #4299e1;
  color: white;
}

.btn-primary:hover {
  background-color: #3182ce;
}

.btn-danger {
  background-color: #f56565;
  color: white;
}

.btn-danger:hover {
  background-color: #e53e3e;
}

.btn-edit {
  background-color: #48bb78;
  color: white;
}

.btn-edit:hover {
  background-color: #38a169;
}
</style>