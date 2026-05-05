<template>
  <div class="app">
    <AppHeader />
    <main class="app-main">
      <div class="container">
        <div class="page-intro">
          <h2 class="section-title">Latest Articles</h2>
          <p class="section-subtitle">
            {{ totalArticles }} articles · {{ totalAds }} sponsored
          </p>
        </div>

        <LoadingSkeleton v-if="loading" :count="6" />
        <ErrorState
          v-else-if="error"
          :message="error"
          @retry="fetchData"
        />
        <ArticleList
          v-else
          :items="mergedList"
          @like="toggleLike"
          @bookmark="toggleBookmark"
        />
      </div>
    </main>
    <footer class="app-footer">
      <div class="container">
        <p class="footer-text">
          © {{ currentYear }} The Daily Read. All rights reserved.
        </p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import AppHeader from './components/AppHeader.vue'
import ArticleList from './components/ArticleList.vue'
import LoadingSkeleton from './components/LoadingSkeleton.vue'
import ErrorState from './components/ErrorState.vue'
import { useArticles } from './composables/useArticles'

const { mergedList, loading, error, fetchData, toggleLike, toggleBookmark } = useArticles()

const totalArticles = computed(() => mergedList.value.filter(i => !i.isAd).length)
const totalAds = computed(() => mergedList.value.filter(i => i.isAd).length)
const currentYear = new Date().getFullYear()

onMounted(() => {
  fetchData()
})
</script>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-main {
  flex: 1;
  padding: 40px 0;
}

.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
}

.page-intro {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 32px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--color-border);
}

.section-title {
  font-family: var(--font-serif);
  font-size: 26px;
  font-weight: 700;
  color: var(--color-ink);
}

.section-subtitle {
  font-size: 13px;
  color: var(--color-ink-muted);
  white-space: nowrap;
}

.app-footer {
  background: var(--color-ink);
  color: rgba(255,255,255,0.5);
  padding: 24px;
  margin-top: auto;
}

.footer-text {
  font-size: 13px;
  text-align: center;
}
</style>
