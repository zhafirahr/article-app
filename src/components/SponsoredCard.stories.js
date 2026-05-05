import SponsoredCard from './SponsoredCard.vue'

export default {
  title: 'Components/SponsoredCard',
  component: SponsoredCard,
  tags: ['autodocs'],
}

const baseAd = {
  id: 'ad-0',
  title: 'Discover the Next Generation of Cloud Infrastructure',
  cover: 'https://picsum.photos/600/400?random=99',
  summary:
    'Scale your workloads effortlessly with our enterprise-grade platform. Built for reliability, designed for developers.',
  bookmarked: false,
  likes: 128,
  isAd: true,
}

export const Default = {
  args: { item: baseAd },
}

export const LongTitle = {
  args: {
    item: {
      ...baseAd,
      title:
        'This Is A Very Long Sponsored Advertisement Title That Tests How The Component Handles Text Overflow In A Card',
    },
  },
}

export const HighLikes = {
  args: {
    item: { ...baseAd, likes: 9999 },
  },
}
