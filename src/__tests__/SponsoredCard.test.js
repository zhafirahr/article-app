import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SponsoredCard from '@/components/SponsoredCard.vue'

const mockAd = {
  id: 'ad-0',
  title: 'Sponsored Ad Title',
  cover: 'https://example.com/ad.jpg',
  summary: 'This is a sponsored ad summary.',
  bookmarked: false,
  likes: 43,
  isAd: true
}

describe('SponsoredCard', () => {
  it('renders title', () => {
    const wrapper = mount(SponsoredCard, { props: { item: mockAd } })
    expect(wrapper.text()).toContain('Sponsored Ad Title')
  })

  it('renders summary', () => {
    const wrapper = mount(SponsoredCard, { props: { item: mockAd } })
    expect(wrapper.text()).toContain('This is a sponsored ad summary.')
  })

  it('displays "Sponsored" badge', () => {
    const wrapper = mount(SponsoredCard, { props: { item: mockAd } })
    expect(wrapper.text()).toContain('Sponsored')
  })

  it('shows likes count', () => {
    const wrapper = mount(SponsoredCard, { props: { item: mockAd } })
    expect(wrapper.text()).toContain('43')
  })

  it('has sponsored-badge-strip element', () => {
    const wrapper = mount(SponsoredCard, { props: { item: mockAd } })
    expect(wrapper.find('.sponsored-badge-strip').exists()).toBe(true)
  })

  it('renders data-testid attribute', () => {
    const wrapper = mount(SponsoredCard, { props: { item: mockAd } })
    expect(wrapper.find('[data-testid="sponsored-card-ad-0"]').exists()).toBe(true)
  })

  it('has "Learn More" CTA button', () => {
    const wrapper = mount(SponsoredCard, { props: { item: mockAd } })
    expect(wrapper.text()).toContain('Learn More')
  })
})
