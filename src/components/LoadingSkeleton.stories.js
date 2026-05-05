import LoadingSkeleton from './LoadingSkeleton.vue'

export default {
  title: 'Components/LoadingSkeleton',
  component: LoadingSkeleton,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
}

export const Default = {
  args: { count: 6 },
}

export const Three = {
  args: { count: 3 },
}

export const Twelve = {
  args: { count: 12 },
}
