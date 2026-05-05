<template>
  <article class="sponsored-card" :data-testid="'sponsored-card-' + item.id">
    <div class="sponsored-badge-strip">
      <div class="sponsored-label">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
        Sponsored
      </div>
      <span class="sponsored-partner">Promoted Content</span>
    </div>
    <div class="sponsored-body">
      <div class="sponsored-image-wrapper">
        <img
          :src="coverSrc"
          :alt="item.title"
          class="sponsored-image"
          loading="lazy"
          @error="onImgError"
        />
      </div>
      <div class="sponsored-content">
        <h2 class="sponsored-title">{{ item.title }}</h2>
        <p class="sponsored-summary">{{ item.summary }}</p>
        <div class="sponsored-footer">
          <div class="sponsored-stats">
            <span class="stat">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              {{ item.likes }}
            </span>
          </div>
          <button class="sponsored-cta">
            Learn More
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed } from "vue"

const props = defineProps({
  item: {
    type: Object,
    required: true
  }
})

const coverSrc = computed(() => {
  const url = props.item.cover || ""
  if (url.includes("placeimg.com")) {
    const seed = encodeURIComponent((props.item.title || props.item.id || "ad").slice(0, 40))
    return `https://picsum.photos/seed/${seed}/600/400`
  }
  return url
})

function onImgError(e) {
  e.target.src = `https://picsum.photos/seed/ad-fallback-${props.item.id}/600/400`
}
</script>

<style scoped>
.sponsored-card {
  background: var(--color-ad-bg);
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1.5px solid var(--color-ad-border);
  position: relative;
  transition: box-shadow var(--transition), transform var(--transition);
  cursor: pointer;
}

.sponsored-card:hover {
  box-shadow: 0 6px 20px rgba(232, 160, 32, 0.2);
  transform: translateY(-2px);
}

.sponsored-badge-strip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 16px;
  background: var(--color-ad-border);
}

.sponsored-label {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #ffffff;
}

.sponsored-partner {
  font-size: 11px;
  font-weight: 400;
  color: rgba(255,255,255,0.8);
  letter-spacing: 0.04em;
}

.sponsored-body {
  display: flex;
  flex-direction: column;
}

.sponsored-image-wrapper {
  aspect-ratio: 16/9;
  overflow: hidden;
}

.sponsored-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  filter: saturate(0.9) brightness(1.02);
}

.sponsored-card:hover .sponsored-image {
  transform: scale(1.04);
}

.sponsored-content {
  padding: 18px 18px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sponsored-title {
  font-family: var(--font-serif);
  font-size: 17px;
  font-weight: 700;
  line-height: 1.35;
  color: var(--color-ink);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.sponsored-summary {
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--color-ink-muted);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.sponsored-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 2px;
}

.sponsored-stats {
  display: flex;
  gap: 12px;
}

.stat {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  font-weight: 500;
  color: var(--color-ink-muted);
}

.sponsored-cta {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: #ffffff;
  background: var(--color-ad-border);
  padding: 7px 14px;
  border-radius: 100px;
  transition: all var(--transition);
}

.sponsored-cta:hover {
  background: #c47000;
  transform: translateX(1px);
}
</style>
