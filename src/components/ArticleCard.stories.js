import ArticleCard from './ArticleCard.vue'

export default {
  title: 'Components/ArticleCard',
  component: ArticleCard,
  tags: ['autodocs'],
  argTypes: {
    onLike: { action: 'like' },
    onBookmark: { action: 'bookmark' },
  },
}

const baseItem = {
  id: 'article-0',
  title: 'The Future of Digital Media in a Post-Algorithm World',
  cover: 'https://picsum.photos/600/400?random=1',
  summary:
    'As social media platforms pivot away from chronological feeds, publishers and readers alike are grappling with what it means to find quality journalism in an era of curated noise.',
  bookmarked: false,
  liked: false,
  likes: 42,
  isAd: false,
}

export const Default = {
  args: { item: baseItem },
}

export const Bookmarked = {
  args: {
    item: { ...baseItem, bookmarked: true },
  },
}

export const Liked = {
  args: {
    item: { ...baseItem, liked: true, likes: 43 },
  },
}

export const LongTitle = {
  args: {
    item: {
      ...baseItem,
      title:
        'This Is An Extremely Long Article Title That Might Overflow The Card Container And Test Our Clamping Logic',
    },
  },
}

export const ShortSummary = {
  args: {
    item: { ...baseItem, summary: 'Brief summary.' },
  },
}

export const HighLikes = {
  args: {
    item: { ...baseItem, likes: 1247 },
  },
}

export const ZeroLikes = {
  args: {
    item: { ...baseItem, likes: 0 },
  },
}
