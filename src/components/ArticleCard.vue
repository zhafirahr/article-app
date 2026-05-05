<template>
  <article class="article-card" :data-testid="'article-card-' + item.id">
    <div class="card-image-wrapper">
      <img
        :src="coverSrc"
        :alt="item.title"
        class="card-image"
        loading="lazy"
        @error="onImgError"
      />
      <div class="card-image-overlay"></div>
    </div>
    <div class="card-body">
      <div class="card-meta">
        <span class="card-category">Article</span>
        <span class="card-dot">·</span>
        <span class="card-time">{{ readTime }} min read</span>
      </div>
      <h2 class="card-title">{{ item.title }}</h2>
      <p class="card-summary">{{ item.summary }}</p>
      <div class="card-footer">
        <div class="card-actions">
          <button
            class="action-btn like-btn"
            :class="{ liked: item.liked }"
            @click.prevent="$emit('like', item.id)"
            :aria-label="item.liked ? 'Unlike' : 'Like'"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" :fill="item.liked ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
            <span>{{ item.likes }}</span>
          </button>
          <button
            class="action-btn bookmark-btn"
            :class="{ bookmarked: item.bookmarked }"
            @click.prevent="$emit('bookmark', item.id)"
            :aria-label="item.bookmarked ? 'Remove bookmark' : 'Bookmark'"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" :fill="item.bookmarked ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
            </svg>
          </button>
        </div>
        <button class="read-btn">Read more</button>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  item: {
    type: Object,
    required: true
  }
})

defineEmits(['like', 'bookmark'])

// placeimg.com is defunct — replace with picsum.photos using a stable seed
const coverSrc = computed(() => {
  const url = props.item.cover || ""
  if (url.includes("placeimg.com")) {
    const seed = encodeURIComponent((props.item.title || props.item.id || "article").slice(0, 40))
    return `https://picsum.photos/seed/${seed}/600/400`
  }
  return url
})

const readTime = computed(() => {
  const words = (props.item.summary || '').split(' ').length
  return Math.max(1, Math.ceil(words / 200))
})

function onImgError(e) {
  e.target.src = `https://picsum.photos/seed/fallback-${props.item.id}/600/400`
}
</script>

<style scoped>
.article-card {
  background: var(--color-paper-card);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-card);
  transition: box-shadow var(--transition), transform var(--transition);
  cursor: pointer;
  display: flex;
  flex-direction: column;
}

.article-card:hover {
  box-shadow: var(--shadow-card-hover);
  transform: translateY(-2px);
}

.card-image-wrapper {
  position: relative;
  aspect-ratio: 16/9;
  overflow: hidden;
  flex-shrink: 0;
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.article-card:hover .card-image {
  transform: scale(1.04);
}

.card-image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.15) 0%, transparent 50%);
}

.card-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 10px;
}

.card-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-ink-muted);
}

.card-category {
  color: var(--color-accent);
}

.card-dot {
  color: var(--color-border);
}

.card-title {
  font-family: var(--font-serif);
  font-size: 18px;
  font-weight: 700;
  line-height: 1.35;
  color: var(--color-ink);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-summary {
  font-size: 14px;
  line-height: 1.65;
  color: var(--color-ink-muted);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 4px;
  padding-top: 12px;
  border-top: 1px solid var(--color-border-light);
}

.card-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 13px;
  font-weight: 500;
  color: var(--color-ink-faint);
  padding: 4px;
  border-radius: var(--radius-sm);
  transition: color var(--transition);
}

.action-btn:hover {
  color: var(--color-ink-muted);
}

.like-btn.liked {
  color: var(--color-accent);
}

.bookmark-btn.bookmarked {
  color: var(--color-ink);
}

.read-btn {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--color-accent);
  padding: 6px 14px;
  border: 1px solid var(--color-accent);
  border-radius: 100px;
  transition: all var(--transition);
}

.read-btn:hover {
  background: var(--color-accent);
  color: white;
}
</style>
