import { describe, it, expect } from 'vitest'
import { getPrimesAbove3, mergeWithAds } from '@/composables/useArticles'

describe('getPrimesAbove3', () => {
  it('returns no primes for limit < 5', () => {
    expect(getPrimesAbove3(4)).toEqual([])
    expect(getPrimesAbove3(3)).toEqual([])
  })

  it('returns primes 5 and 7 for limit 10', () => {
    expect(getPrimesAbove3(10)).toEqual([5, 7])
  })

  it('returns correct primes up to 20', () => {
    expect(getPrimesAbove3(20)).toEqual([5, 7, 11, 13, 17, 19])
  })

  it('does not include 2, 3, or 4', () => {
    const primes = getPrimesAbove3(20)
    expect(primes).not.toContain(2)
    expect(primes).not.toContain(3)
    expect(primes).not.toContain(4)
  })

  it('does not include composite numbers', () => {
    const primes = getPrimesAbove3(30)
    expect(primes).not.toContain(9)
    expect(primes).not.toContain(15)
    expect(primes).not.toContain(25)
  })
})

describe('mergeWithAds', () => {
  const makeArticles = (n) =>
    Array.from({ length: n }, (_, i) => ({
      title: `Article ${i + 1}`,
      cover: '',
      summary: '',
      bookmarked: false,
      likes: 0
    }))

  const makeAds = (n) =>
    Array.from({ length: n }, (_, i) => ({
      title: `Ad ${i + 1}`,
      cover: '',
      summary: '',
      bookmarked: false,
      likes: 0
    }))

  it('returns empty array for empty articles', () => {
    expect(mergeWithAds([], makeAds(3))).toEqual([])
  })

  it('marks ads with isAd: true', () => {
    const result = mergeWithAds(makeArticles(10), makeAds(3))
    const ads = result.filter(i => i.isAd)
    expect(ads.length).toBeGreaterThan(0)
    ads.forEach(ad => expect(ad.isAd).toBe(true))
  })

  it('marks regular articles with isAd: false', () => {
    const result = mergeWithAds(makeArticles(10), makeAds(3))
    const articles = result.filter(i => !i.isAd)
    articles.forEach(a => expect(a.isAd).toBe(false))
  })

  it('inserts ad at position 5 (1-based), not at position 3 or 4', () => {
    // positions 3 and 4 should not have ads (prime must be > 3)
    const result = mergeWithAds(makeArticles(10), makeAds(5))
    expect(result[2].isAd).toBe(false) // position 3
    expect(result[3].isAd).toBe(false) // position 4
    expect(result[4].isAd).toBe(true)  // position 5 (first prime > 3)
  })

  it('inserts ad at position 7', () => {
    const result = mergeWithAds(makeArticles(15), makeAds(5))
    expect(result[6].isAd).toBe(true)  // position 7
  })

  it('does not insert ad when no ads are left', () => {
    // Only 1 ad available; should be placed at position 5 only
    const result = mergeWithAds(makeArticles(15), makeAds(1))
    const adCount = result.filter(i => i.isAd).length
    expect(adCount).toBe(1)
  })

  it('all articles are present in result', () => {
    const articles = makeArticles(8)
    const ads = makeAds(3)
    const result = mergeWithAds(articles, ads)
    const resultArticles = result.filter(i => !i.isAd)
    expect(resultArticles.length).toBe(articles.length)
  })

  it('assigns unique ids to each item', () => {
    const result = mergeWithAds(makeArticles(10), makeAds(3))
    const ids = result.map(i => i.id)
    const uniqueIds = new Set(ids)
    expect(uniqueIds.size).toBe(ids.length)
  })
})
