import { useState, useEffect } from 'react'

function readStorage(key, initialValue) {
  if (!key) return initialValue
  try {
    const saved = localStorage.getItem(key)
    if (saved !== null) {
      return JSON.parse(saved)
    }
  } catch (err) {
    console.error(`Error reading localStorage key "${key}":`, err)
  }
  return initialValue
}

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readStorage(key, initialValue))
  const [prevKey, setPrevKey] = useState(key)

  // Reload stored data immediately when the user/key changes
  if (key !== prevKey) {
    setPrevKey(key)
    setValue(readStorage(key, initialValue))
  }

  useEffect(() => {
    if (!key) return // Do not save anything for guests
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (err) {
      console.error(`Error setting localStorage key "${key}":`, err)
    }
  }, [key, value])

  return [value, setValue]
}