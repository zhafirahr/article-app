import { ref, computed } from 'vue'

const ARTICLES_URL = 'https://gist.githubusercontent.com/shafhik/2066a4cc87807262d4823fb3bdb2e1d4/raw/d0c3c3612b40649b4869dd5d5adb39d819fd8db3/articles.json'
const ADS_URL = 'https://gist.githubusercontent.com/shafhik/2066a4cc87807262d4823fb3bdb2e1d4/raw/d0c3c3612b40649b4869dd5d5adb39d819fd8db3/ads.json'

/**
 * Returns prime numbers > 3 up to a given limit.
 * Primes: 5, 7, 11, 13, 17, 19, 23, ...
 */
export function getPrimesAbove3(limit) {
  const primes = []
  for (let n = 5; n <= limit; n++) {
    let isPrime = true
    for (let i = 2; i <= Math.sqrt(n); i++) {
      if (n % i === 0) { isPrime = false; break }
    }
    if (isPrime) primes.push(n)
  }
  return primes
}

/**
 * Merges articles array with ads, inserting ads at prime index positions (> 3).
 * The final list uses 1-based indexing for display purposes.
 * Insertion is based on the final list index: positions 5, 7, 11, 13, ... (1-based)
 */
export function mergeWithAds(articles, ads) {
  if (!articles.length) return []

  // We'll build the merged list. We track the final list length to determine
  // which 1-based positions are prime > 3.
  const result = []
  let articleIdx = 0
  let adIdx = 0
  let position = 1 // 1-based position in the final list

  // Precompute prime positions in the range we'll need
  // Rough upper bound: articles + ads
  const upperBound = articles.length + ads.length + 50
  const primeSet = new Set(getPrimesAbove3(upperBound))

  while (articleIdx < articles.length) {
    if (primeSet.has(position) && adIdx < ads.length) {
      // Insert ad at this prime position
      result.push({
        ...ads[adIdx],
        isAd: true,
        id: `ad-${adIdx}`
      })
      adIdx++
    } else {
      result.push({
        ...articles[articleIdx],
        isAd: false,
        id: `article-${articleIdx}`
      })
      articleIdx++
    }
    position++
  }

  return result
}

export function useArticles() {
  const articles = ref([])
  const ads = ref([])
  const mergedList = computed(() => mergeWithAds(articles.value, ads.value))
  const loading = ref(true)
  const error = ref(null)

  async function fetchData() {
    loading.value = true
    error.value = null
    try {
      const [articlesRes, adsRes] = await Promise.all([
        fetch(ARTICLES_URL),
        fetch(ADS_URL)
      ])
      if (!articlesRes.ok || !adsRes.ok) throw new Error('Failed to fetch data')
      const [articlesData, adsData] = await Promise.all([
        articlesRes.json(),
        adsRes.json()
      ])
      articles.value = articlesData
      ads.value = adsData
    } catch (err) {
      error.value = err.message || 'Something went wrong'
    } finally {
      loading.value = false
    }
  }

  function toggleBookmark(id) {
    const item = mergedList.value.find(i => i.id === id)
    if (item) item.bookmarked = !item.bookmarked
  }

  function toggleLike(id) {
    const item = mergedList.value.find(i => i.id === id)
    if (item) {
      item.liked = !item.liked
      item.likes = item.liked ? item.likes + 1 : item.likes - 1
    }
  }

  return { mergedList, loading, error, fetchData, toggleBookmark, toggleLike }
}
