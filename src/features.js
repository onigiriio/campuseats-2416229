// src/features.js
// Pure function for Digit 9: Recently Viewed (newest first, dedupe, max 5)
export function addRecentItem(list, item, max = 5) {
  if (!item || !item.id) return list
  const withoutDuplicate = list.filter((existing) => existing.id !== item.id)
  return [item, ...withoutDuplicate].slice(0, max)
}