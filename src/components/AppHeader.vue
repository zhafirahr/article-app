<template>
  <header class="app-header">
    <div class="header-top">
      <div class="header-date">{{ formattedDate }}</div>
      <div class="header-actions">
        <button class="header-btn" aria-label="Search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
        </button>
        <button class="header-btn" aria-label="Bookmark">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
          </svg>
        </button>
      </div>
    </div>
    <div class="header-main">
      <div class="header-rule"></div>
      <h1 class="header-title">The Daily Read</h1>
      <div class="header-rule"></div>
    </div>
    <nav class="header-nav">
      <a href="#" class="nav-link active">All</a>
      <a href="#" class="nav-link">Technology</a>
      <a href="#" class="nav-link">Business</a>
      <a href="#" class="nav-link">Culture</a>
      <a href="#" class="nav-link">Science</a>
    </nav>
  </header>
</template>

<script setup>
import { computed } from 'vue'

const formattedDate = computed(() => {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
})
</script>

<style scoped>
.app-header {
  background: var(--color-paper-card);
  border-bottom: 2px solid var(--color-ink);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 24px;
  border-bottom: 1px solid var(--color-border);
}

.header-date {
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-ink-muted);
}

.header-actions {
  display: flex;
  gap: 8px;
}

.header-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  color: var(--color-ink);
  transition: background var(--transition);
}

.header-btn:hover {
  background: var(--color-paper-warm);
}

.header-main {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 16px 24px;
}

.header-rule {
  flex: 1;
  height: 1px;
  background: var(--color-ink);
}

.header-title {
  font-family: var(--font-serif);
  font-size: clamp(28px, 5vw, 42px);
  font-weight: 700;
  letter-spacing: -0.02em;
  white-space: nowrap;
  color: var(--color-ink);
}

.header-nav {
  display: flex;
  gap: 0;
  padding: 0 16px;
  overflow-x: auto;
  scrollbar-width: none;
}

.header-nav::-webkit-scrollbar { display: none; }

.nav-link {
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-ink-muted);
  padding: 10px 14px;
  border-bottom: 2px solid transparent;
  transition: all var(--transition);
  white-space: nowrap;
}

.nav-link:hover,
.nav-link.active {
  color: var(--color-ink);
  border-bottom-color: var(--color-accent);
}
</style>
