<template>
  <section class="article-list" data-testid="article-list">
    <TransitionGroup name="card" tag="div" class="article-grid">
      <component
        v-for="item in items"
        :key="item.id"
        :is="item.isAd ? SponsoredCard : ArticleCard"
        :item="item"
        @like="$emit('like', $event)"
        @bookmark="$emit('bookmark', $event)"
      />
    </TransitionGroup>
  </section>
</template>

<script setup>
import ArticleCard from './ArticleCard.vue'
import SponsoredCard from './SponsoredCard.vue'

defineProps({
  items: {
    type: Array,
    required: true,
    default: () => []
  }
})

defineEmits(['like', 'bookmark'])
</script>

<style scoped>
.article-list {
  width: 100%;
}

.article-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
}

.card-enter-active {
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}

.card-enter-from {
  opacity: 0;
  transform: translateY(16px);
}
</style>
