<template>
  <div class="home page-container">
    <section class="hero">
      <div class="hero-content">
        <h1>{{ $t('home.welcome') }}</h1>
        <p>{{ $t('home.intro') }}</p>
        <div class="hero-buttons">
          <router-link to="/projects" class="btn">{{ $t('home.viewWork') }}</router-link>
          <a href="#contact" class="btn btn-outline">{{ $t('home.contact') }}</a>
        </div>
      </div>
      <div class="hero-image">
        <div class="profile-placeholder">
          <span>Profile Image</span>
        </div>
      </div>
    </section>

    <section class="skills-section">
      <h2>Technical Skills</h2>
      <div class="skills-grid">
        <div class="skill-category">
          <h3>Frontend</h3>
          <ul>
            <li>Vue.js</li>
            <li>React</li>
            <li>JavaScript</li>
            <li>HTML/CSS</li>
          </ul>
        </div>
        <div class="skill-category">
          <h3>Backend</h3>
          <ul>
            <li>Node.js</li>
            <li>Python</li>
            <li>PHP</li>
            <li>MySQL</li>
          </ul>
        </div>
        <div class="skill-category">
          <h3>Tools</h3>
          <ul>
            <li>Git</li>
            <li>Docker</li>
            <li>VS Code</li>
            <li>Figma</li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Home'
}
</script>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  margin-bottom: 4rem;
}

.hero-content h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  color: #2c3e50;
}

.hero-content p {
  font-size: 1.2rem;
  margin-bottom: 2rem;
  color: #666;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
}

.btn-outline {
  background: transparent;
  border: 2px solid #3498db;
  color: #3498db;
}

.btn-outline:hover {
  background: #3498db;
  color: white;
}

.profile-placeholder {
  width: 300px;
  height: 300px;
  background: #bdc3c7;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  color: #666;
  font-size: 1.1rem;
}

.skills-section h2 {
  text-align: center;
  margin-bottom: 2rem;
  color: #2c3e50;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.skill-category {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.skill-category h3 {
  color: #3498db;
  margin-bottom: 1rem;
}

.skill-category ul {
  list-style: none;
}

.skill-category li {
  padding: 0.5rem 0;
  border-bottom: 1px solid #ecf0f1;
}

.skill-category li:last-child {
  border-bottom: none;
}
</style>