<template>
  <div class="error-state" data-testid="error-state">
    <div class="error-icon">
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
    </div>
    <h3 class="error-title">Failed to load articles</h3>
    <p class="error-message">{{ message }}</p>
    <button class="retry-btn" @click="$emit('retry')">Try Again</button>
  </div>
</template>

<script setup>
defineProps({
  message: {
    type: String,
    default: 'Something went wrong. Please try again.'
  }
})
defineEmits(['retry'])
</script>

<style scoped>
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 24px;
  text-align: center;
  gap: 16px;
}

.error-icon {
  color: var(--color-accent);
  opacity: 0.6;
}

.error-title {
  font-family: var(--font-serif);
  font-size: 22px;
  font-weight: 700;
  color: var(--color-ink);
}

.error-message {
  font-size: 15px;
  color: var(--color-ink-muted);
  max-width: 360px;
}

.retry-btn {
  margin-top: 8px;
  padding: 10px 28px;
  background: var(--color-ink);
  color: white;
  border-radius: 100px;
  font-size: 14px;
  font-weight: 500;
  transition: background var(--transition);
}

.retry-btn:hover {
  background: var(--color-accent);
}
</style>
