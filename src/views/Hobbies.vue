<template>
  <div class="hobbies page-container">
    <h1>{{ $t('hobbies.title') }}</h1>
    
    <div class="grid grid-3">
      <div class="hobby-card">
        <div class="hobby-icon">💻</div>
        <h3>{{ $t('hobbies.coding') }}</h3>
        <p>Exploring new technologies and building side projects. Currently learning about AI/ML and cloud computing.</p>
      </div>

      <div class="hobby-card">
        <div class="hobby-icon">📚</div>
        <h3>{{ $t('hobbies.reading') }}</h3>
        <p>Enjoy reading tech blogs, science fiction, and personal development books. Favorite authors include Isaac Asimov and Malcolm Gladwell.</p>
      </div>

      <div class="hobby-card">
        <div class="hobby-icon">🎮</div>
        <h3>{{ $t('hobbies.gaming') }}</h3>
        <p>Playing strategy games and RPGs. Interested in game development and interactive storytelling.</p>
      </div>

      <div class="hobby-card">
        <div class="hobby-icon">📷</div>
        <h3>{{ $t('hobbies.photography') }}</h3>
        <p>Capturing landscapes and urban scenes. Particularly interested in architectural and street photography.</p>
      </div>

      <div class="hobby-card">
        <div class="hobby-icon">✈️</div>
        <h3>{{ $t('hobbies.travel') }}</h3>
        <p>Exploring new cultures and destinations across Southeast Asia. Documenting experiences through photography and writing.</p>
      </div>

      <div class="hobby-card">
        <div class="hobby-icon">🎵</div>
        <h3>Music</h3>
        <p>Playing guitar and listening to various music genres. Particularly enjoy jazz, classical, and electronic music.</p>
      </div>
    </div>

    <div class="card">
      <h3>Recent Projects & Activities</h3>
      <div class="activities">
        <div class="activity-item">
          <h4>Photography Exhibition</h4>
          <span>2023</span>
          <p>Participated in local photography exhibition showcasing Cambodian architecture</p>
        </div>
        <div class="activity-item">
          <h4>Open Source Contribution</h4>
          <span>2023</span>
          <p>Contributed to Vue.js ecosystem projects and documentation</p>
        </div>
        <div class="activity-item">
          <h4>Tech Workshop</h4>
          <span>2022</span>
          <p>Conducted workshops on web development for university students</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Hobbies'
}
</script>

<style scoped>
.hobby-card {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  text-align: center;
  transition: transform 0.3s ease;
}

.hobby-card:hover {
  transform: translateY(-5px);
}

.hobby-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.hobby-card h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.hobby-card p {
  color: #666;
  line-height: 1.6;
}

.activities {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.activity-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 6px;
  border-left: 4px solid #3498db;
}

.activity-item h4 {
  color: #2c3e50;
  margin: 0;
}

.activity-item span {
  color: #3498db;
  font-weight: bold;
  font-size: 0.9rem;
}

.activity-item p {
  margin: 0;
  color: #666;
}
</style>