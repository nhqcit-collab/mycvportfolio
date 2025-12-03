<template>
  <div class="experience page-container">
    <h1>{{ $t('experience.title') }}</h1>
    
    <div class="experience-timeline">
      <div class="experience-item">
        <div class="experience-header">
          <h3>{{ $t('experience.job1.title') }}</h3>
          <span class="company">{{ $t('experience.job1.company') }}</span>
          <span class="period">{{ $t('experience.job1.period') }}</span>
        </div>
        <p>{{ $t('experience.job1.description') }}</p>
        <div class="responsibilities">
          <h4>Key Responsibilities:</h4>
          <ul>
            <li>Lead frontend development for multiple client projects</li>
            <li>Mentor junior developers and conduct code reviews</li>
            <li>Implement responsive designs and optimize performance</li>
            <li>Collaborate with UX/UI designers and backend teams</li>
          </ul>
        </div>
      </div>

      <div class="experience-item">
        <div class="experience-header">
          <h3>{{ $t('experience.job2.title') }}</h3>
          <span class="company">{{ $t('experience.job2.company') }}</span>
          <span class="period">{{ $t('experience.job2.period') }}</span>
        </div>
        <p>{{ $t('experience.job2.description') }}</p>
        <div class="responsibilities">
          <h4>Key Responsibilities:</h4>
          <ul>
            <li>Developed and maintained company websites</li>
            <li>Implemented responsive web designs</li>
            <li>Collaborated with design team on UI/UX improvements</li>
            <li>Participated in agile development processes</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Experience'
}
</script>

<style scoped>
.experience-timeline {
  max-width: 800px;
  margin: 0 auto;
}

.experience-item {
  background: white;
  padding: 2rem;
  margin-bottom: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  border-left: 4px solid #3498db;
}

.experience-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.experience-header h3 {
  color: #2c3e50;
  margin: 0;
  flex-basis: 100%;
  margin-bottom: 0.5rem;
}

.company {
  color: #3498db;
  font-weight: bold;
}

.period {
  color: #7f8c8d;
  font-style: italic;
}

.responsibilities {
  margin-top: 1.5rem;
}

.responsibilities h4 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.responsibilities ul {
  list-style: none;
  padding-left: 0;
}

.responsibilities li {
  padding: 0.3rem 0;
  position: relative;
  padding-left: 1.5rem;
}

.responsibilities li::before {
  content: '▸';
  color: #3498db;
  position: absolute;
  left: 0;
}
</style>