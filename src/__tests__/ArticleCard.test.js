import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ArticleCard from '@/components/ArticleCard.vue'

const mockArticle = {
  id: 'article-0',
  title: 'Test Article Title',
  cover: 'https://example.com/img.jpg',
  summary: 'This is a test summary for the article.',
  bookmarked: false,
  liked: false,
  likes: 10,
  isAd: false
}

describe('ArticleCard', () => {
  it('renders title', () => {
    const wrapper = mount(ArticleCard, { props: { item: mockArticle } })
    expect(wrapper.text()).toContain('Test Article Title')
  })

  it('renders summary', () => {
    const wrapper = mount(ArticleCard, { props: { item: mockArticle } })
    expect(wrapper.text()).toContain('This is a test summary for the article.')
  })

  it('renders likes count', () => {
    const wrapper = mount(ArticleCard, { props: { item: mockArticle } })
    expect(wrapper.text()).toContain('10')
  })

  it('emits like event when like button is clicked', async () => {
    const wrapper = mount(ArticleCard, { props: { item: mockArticle } })
    await wrapper.find('.like-btn').trigger('click')
    expect(wrapper.emitted('like')).toBeTruthy()
    expect(wrapper.emitted('like')[0]).toEqual([mockArticle.id])
  })

  it('emits bookmark event when bookmark button is clicked', async () => {
    const wrapper = mount(ArticleCard, { props: { item: mockArticle } })
    await wrapper.find('.bookmark-btn').trigger('click')
    expect(wrapper.emitted('bookmark')).toBeTruthy()
    expect(wrapper.emitted('bookmark')[0]).toEqual([mockArticle.id])
  })

  it('applies liked class when item.liked is true', () => {
    const wrapper = mount(ArticleCard, {
      props: { item: { ...mockArticle, liked: true } }
    })
    expect(wrapper.find('.like-btn').classes()).toContain('liked')
  })

  it('applies bookmarked class when item.bookmarked is true', () => {
    const wrapper = mount(ArticleCard, {
      props: { item: { ...mockArticle, bookmarked: true } }
    })
    expect(wrapper.find('.bookmark-btn').classes()).toContain('bookmarked')
  })

  it('renders data-testid attribute', () => {
    const wrapper = mount(ArticleCard, { props: { item: mockArticle } })
    expect(wrapper.find('[data-testid="article-card-article-0"]').exists()).toBe(true)
  })
})
