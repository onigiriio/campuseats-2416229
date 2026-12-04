// src/_tests_/features.test.js
import { describe, it, expect } from 'vitest'
import { addRecentItem } from '../features.js'

const makeItem = (id) => ({ id, name: `Woodfire Burger ${id}`, price: 15.9 })

describe('addRecentItem (Recently Viewed)', () => {
  it('places the newest viewed item first', () => {
    const first = addRecentItem([], makeItem('a'))
    const second = addRecentItem(first, makeItem('b'))
    expect(second.map((item) => item.id)).toEqual(['b', 'a'])
  })

  it('deduplicates an already-viewed item and moves it to the front', () => {
    const start = [makeItem('c'), makeItem('b'), makeItem('a')]
    const result = addRecentItem(start, makeItem('a'))
    expect(result.map((item) => item.id)).toEqual(['a', 'c', 'b'])
  })

  it('keeps at most 5 items (edge case)', () => {
    const start = ['5', '4', '3', '2', '1'].map(makeItem)
    const result = addRecentItem(start, makeItem('6'))
    expect(result).toHaveLength(5)
    expect(result.map((item) => item.id)).toEqual(['6', '5', '4', '3', '2'])
  })
})