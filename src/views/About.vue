<template>
  <div class="about page-container">
    <div class="card">
      <h2>{{ $t('about.title') }}</h2>
      <p>{{ $t('about.description') }}</p>
    </div>

    <div class="grid grid-2">
      <div class="card">
        <h3>{{ $t('about.skills') }}</h3>
        <div class="skills-list">
          <div class="skill-item">
            <span>Vue.js</span>
            <div class="skill-bar">
              <div class="skill-level" style="width: 90%"></div>
            </div>
          </div>
          <div class="skill-item">
            <span>JavaScript</span>
            <div class="skill-bar">
              <div class="skill-level" style="width: 85%"></div>
            </div>
          </div>
          <div class="skill-item">
            <span>React</span>
            <div class="skill-bar">
              <div class="skill-level" style="width: 80%"></div>
            </div>
          </div>
          <div class="skill-item">
            <span>Node.js</span>
            <div class="skill-bar">
              <div class="skill-level" style="width: 75%"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <h3>{{ $t('about.contactInfo') }}</h3>
        <div class="contact-info">
          <p><strong>Email:</strong> your.email@example.com</p>
          <p><strong>Phone:</strong> +855 12 345 678</p>
          <p><strong>Location:</strong> Phnom Penh, Cambodia</p>
          <p><strong>GitHub:</strong> github.com/yourusername</p>
          <p><strong>LinkedIn:</strong> linkedin.com/in/yourprofile</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'About'
}
</script>

<style scoped>
.skills-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.skill-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.skill-bar {
  background: #ecf0f1;
  border-radius: 10px;
  height: 8px;
  overflow: hidden;
}

.skill-level {
  background: #3498db;
  height: 100%;
  border-radius: 10px;
  transition: width 0.3s ease;
}

.contact-info p {
  margin-bottom: 1rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid #ecf0f1;
}

.contact-info p:last-child {
  border-bottom: none;
}
</style>