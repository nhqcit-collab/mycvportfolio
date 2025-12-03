<template>
  <div id="app">
    <nav class="navbar">
      <div class="nav-brand">
        <h2>Y limSros</h2>
      </div>
      <div class="nav-links">
        <router-link to="/">{{ $t('nav.home') }}</router-link>
        <router-link to="/about">{{ $t('nav.about') }}</router-link>
        <router-link to="/education">{{ $t('nav.education') }}</router-link>
        <router-link to="/experience">{{ $t('nav.experience') }}</router-link>
        <router-link to="/projects">{{ $t('nav.projects') }}</router-link>
        <router-link to="/hobbies">{{ $t('nav.hobbies') }}</router-link>
      </div>
      <div class="language-switcher">
        <button @click="switchLanguage('en')" :class="{ active: currentLocale === 'en' }">EN</button>
        <button @click="switchLanguage('km')" :class="{ active: currentLocale === 'km' }">KM</button>
      </div>
    </nav>

    <main class="main-content">
      <router-view />
    </main>

    <footer class="footer">
      <p>&copy; 2025 Ylimsros Portfolio. All rights reserved.</p>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'App',
  methods: {
    switchLanguage(lang) {
      this.$i18n.locale = lang
    }
  },
  computed: {
    currentLocale() {
      return this.$i18n.locale
    }
  }
}
</script>

<style>
/* Your existing styles remain the same */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Arial', sans-serif;
  line-height: 1.6;
  color: #333;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: #2c3e50;
  color: white;
  position: fixed;
  width: 100%;
  top: 0;
  z-index: 1000;
}

.nav-brand h2 {
  margin: 0;
}

.nav-links {
  display: flex;
  gap: 2rem;
}

.nav-links a {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: background 0.3s;
}

.nav-links a:hover,
.nav-links a.router-link-active {
  background: #34495e;
}

.language-switcher {
  display: flex;
  gap: 0.5rem;
}

.language-switcher button {
  padding: 0.5rem 1rem;
  border: 1px solid white;
  background: transparent;
  color: white;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s;
}

.language-switcher button.active {
  background: white;
  color: #2c3e50;
}

.main-content {
  margin-top: 80px;
  min-height: calc(100vh - 160px);
  padding: 2rem;
}

.footer {
  background: #2c3e50;
  color: white;
  text-align: center;
  padding: 1rem;
  position: relative;
  bottom: 0;
  width: 100%;
}

.page-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.card {
  background: white;
  border-radius: 8px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  border-left: 4px solid #3498db;
}

.card h2 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.btn {
  display: inline-block;
  padding: 0.8rem 1.5rem;
  background: #3498db;
  color: white;
  text-decoration: none;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  transition: background 0.3s;
}

.btn:hover {
  background: #2980b9;
}

.grid {
  display: grid;
  gap: 2rem;
}

.grid-2 {
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
}

.grid-3 {
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
}
</style>