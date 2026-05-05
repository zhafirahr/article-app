import ArticleList from './ArticleList.vue'
import { mergeWithAds } from '../composables/useArticles'

export default {
  title: 'Components/ArticleList',
  component: ArticleList,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
}

const articles = Array.from({ length: 12 }, (_, i) => ({
  title: `Article ${i + 1}: Sample Headline for This Story`,
  cover: `https://picsum.photos/600/400?random=${i + 1}`,
  summary:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  bookmarked: i % 3 === 0,
  liked: i % 5 === 0,
  likes: Math.floor(Math.random() * 50),
  isAd: false,
}))

const ads = Array.from({ length: 4 }, (_, i) => ({
  title: `Sponsored: Product ${i + 1} — Promoted Content`,
  cover: `https://picsum.photos/600/400?random=${i + 100}`,
  summary: 'Discover the future of technology with our innovative platform. Built for scale.',
  bookmarked: false,
  likes: 99,
  isAd: true,
}))

const merged = mergeWithAds(articles, ads)

export const Default = {
  args: { items: merged },
}

export const OnlyArticles = {
  args: {
    items: articles.map((a, i) => ({ ...a, id: `article-${i}`, isAd: false })),
  },
}

export const Empty = {
  args: { items: [] },
}
