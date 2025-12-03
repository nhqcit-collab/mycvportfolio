<template>
  <div class="projects page-container">
    <h1>GitHub Projects</h1>
    
    <div class="projects-controls">
      <input 
        v-model="searchQuery"
        type="text" 
        placeholder="Search repositories..."
        class="search-input"
      >
      <select v-model="sortBy" class="sort-select">
        <option value="updated">Last Updated</option>
        <option value="created">Created Date</option>
        <option value="name">Name</option>
        <option value="stars">Stars</option>
      </select>
    </div>

    <div v-if="loading" class="loading">Loading repositories...</div>
    
    <div v-else-if="error" class="error">
      Error loading repositories: {{ error }}
    </div>

    <div v-else class="projects-grid">
      <div 
        v-for="repo in filteredRepos" 
        :key="repo.id" 
        class="project-card"
      >
        <h3>{{ repo.name }}</h3>
        <p class="description">{{ repo.description }}</p>
        
        <div class="project-meta">
          <span class="language">{{ repo.language }}</span>
          <span class="stars">⭐ {{ repo.stargazers_count }}</span>
          <span class="forks">🍴 {{ repo.forks_count }}</span>
        </div>
        
        <div class="project-links">
          <a :href="repo.html_url" target="_blank" class="btn btn-small">View on GitHub</a>
          <a 
            v-if="repo.homepage" 
            :href="repo.homepage" 
            target="_blank" 
            class="btn btn-small btn-outline"
          >
            Live Demo
          </a>
        </div>
        
        <div class="project-updated">
          Updated: {{ formatDate(repo.updated_at) }}
        </div>
      </div>
    </div>

    <div v-if="!loading && filteredRepos.length === 0" class="no-results">
      No repositories found matching your search.
    </div>
  </div>
</template>

<script>
export default {
  name: 'Projects',
  data() {
    return {
      repositories: [],
      loading: true,
      error: null,
      searchQuery: '',
      sortBy: 'updated'
    }
  },
  computed: {
    filteredRepos() {
      let repos = [...this.repositories]
      
      // Filter by search query
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase()
        repos = repos.filter(repo => 
          repo.name.toLowerCase().includes(query) ||
          (repo.description && repo.description.toLowerCase().includes(query))
        )
      }
      
      // Sort repositories
      switch (this.sortBy) {
        case 'updated':
          repos.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
          break
        case 'created':
          repos.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
          break
        case 'name':
          repos.sort((a, b) => a.name.localeCompare(b.name))
          break
        case 'stars':
          repos.sort((a, b) => b.stargazers_count - a.stargazers_count)
          break
      }
      
      return repos
    }
  },
  async mounted() {
    await this.fetchRepositories()
  },
  methods: {
    async fetchRepositories() {
      try {
        this.loading = true
        // Replace with your GitHub username or any other username
        const username = 'vuejs' // Example username
        const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=20`)
        
        if (!response.ok) {
          throw new Error('Failed to fetch repositories')
        }
        
        this.repositories = await response.json()
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },
    formatDate(dateString) {
      return new Date(dateString).toLocaleDateString()
    }
  }
}
</script>

<style scoped>
.projects-controls {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  align-items: center;
}

.search-input {
  flex: 1;
  padding: 0.8rem;
  border: 1px solid #bdc3c7;
  border-radius: 4px;
  font-size: 1rem;
}

.sort-select {
  padding: 0.8rem;
  border: 1px solid #bdc3c7;
  border-radius: 4px;
  background: white;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
}

.project-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  border-top: 4px solid #3498db;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.project-card h3 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
  word-break: break-word;
}

.description {
  color: #666;
  margin-bottom: 1rem;
  flex-grow: 1;
}

.project-meta {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.language, .stars, .forks {
  font-size: 0.9rem;
  color: #7f8c8d;
}

.language {
  color: #3498db;
  font-weight: bold;
}

.project-links {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.btn-small {
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
}

.project-updated {
  font-size: 0.8rem;
  color: #95a5a6;
  text-align: right;
}

.loading, .error, .no-results {
  text-align: center;
  padding: 2rem;
  font-size: 1.1rem;
  color: #666;
}

.error {
  color: #e74c3c;
}
</style>