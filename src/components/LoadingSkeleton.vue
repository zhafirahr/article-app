<template>
  <div class="skeleton-grid" data-testid="loading-skeleton">
    <div v-for="n in count" :key="n" class="skeleton-card">
      <div class="skeleton-img shimmer"></div>
      <div class="skeleton-body">
        <div class="skeleton-line short shimmer"></div>
        <div class="skeleton-line long shimmer"></div>
        <div class="skeleton-line medium shimmer"></div>
        <div class="skeleton-line medium shimmer"></div>
        <div class="skeleton-footer">
          <div class="skeleton-circle shimmer"></div>
          <div class="skeleton-line short shimmer"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  count: {
    type: Number,
    default: 6
  }
})
</script>

<style scoped>
.skeleton-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
}

.skeleton-card {
  background: var(--color-paper-card);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-card);
}

.skeleton-img {
  aspect-ratio: 16/9;
  width: 100%;
}

.skeleton-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.skeleton-line {
  height: 14px;
  border-radius: 7px;
}

.skeleton-line.short { width: 35%; }
.skeleton-line.medium { width: 80%; }
.skeleton-line.long { width: 100%; height: 18px; }

.skeleton-footer {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 8px;
  padding-top: 12px;
  border-top: 1px solid var(--color-border-light);
}

.skeleton-circle {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  flex-shrink: 0;
}

@keyframes shimmer {
  0% { background-position: -600px 0; }
  100% { background-position: 600px 0; }
}

.shimmer {
  background: linear-gradient(
    90deg,
    var(--color-paper-warm) 25%,
    var(--color-border-light) 50%,
    var(--color-paper-warm) 75%
  );
  background-size: 1200px 100%;
  animation: shimmer 1.6s ease-in-out infinite;
}
</style>
