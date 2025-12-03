<template>
  <div class="education page-container">
    <h1>{{ $t('education.title') }}</h1>
    
    <div class="timeline">
      <div class="timeline-item">
        <div class="timeline-content">
          <h3>{{ $t('education.degree1') }}</h3>
          <h4>{{ $t('education.school1') }}</h4>
          <span class="timeline-date">{{ $t('education.year1') }}</span>
          <p>Graduated with honors. Focused on software engineering, algorithms, and web technologies.</p>
        </div>
      </div>
      
      <div class="timeline-item">
        <div class="timeline-content">
          <h3>{{ $t('education.degree2') }}</h3>
          <h4>{{ $t('education.school2') }}</h4>
          <span class="timeline-date">{{ $t('education.year2') }}</span>
          <p>Completed high school with focus on science and mathematics.</p>
        </div>
      </div>
    </div>

    <div class="card">
      <h3>Certifications</h3>
      <div class="certifications">
        <div class="cert-item">
          <h4>Vue.js Developer Certification</h4>
          <span>2023</span>
        </div>
        <div class="cert-item">
          <h4>AWS Cloud Practitioner</h4>
          <span>2022</span>
        </div>
        <div class="cert-item">
          <h4>JavaScript Algorithms and Data Structures</h4>
          <span>2021</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Education'
}
</script>

<style scoped>
.timeline {
  position: relative;
  max-width: 800px;
  margin: 2rem auto;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 2px;
  background: #3498db;
  transform: translateX(-50%);
}

.timeline-item {
  padding: 2rem 0;
  position: relative;
  width: 50%;
}

.timeline-item:nth-child(odd) {
  left: 0;
  padding-right: 3rem;
}

.timeline-item:nth-child(even) {
  left: 50%;
  padding-left: 3rem;
}

.timeline-content {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  position: relative;
}

.timeline-content::before {
  content: '';
  position: absolute;
  top: 50%;
  width: 20px;
  height: 20px;
  background: #3498db;
  border-radius: 50%;
  transform: translateY(-50%);
}

.timeline-item:nth-child(odd) .timeline-content::before {
  right: -40px;
}

.timeline-item:nth-child(even) .timeline-content::before {
  left: -40px;
}

.timeline-date {
  color: #3498db;
  font-weight: bold;
  display: block;
  margin-bottom: 0.5rem;
}

.certifications {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cert-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 4px;
}

.cert-item h4 {
  margin: 0;
  color: #2c3e50;
}

.cert-item span {
  color: #7f8c8d;
  font-weight: bold;
}
</style>