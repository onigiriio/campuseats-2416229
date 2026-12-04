// src/context/CartProvider.jsx
import { useCallback, useEffect, useMemo, useState } from 'react'
import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useAuth } from '../hooks/useAuth.js'
import { addRecentItem } from '../features.js'
import {
  subscribeToRecentlyViewed,
  saveRecentlyViewed,
  clearRecentlyViewed,
} from '../services/recent.js'

export function CartProvider({ children }) {
  const { user } = useAuth()
  const [cart, setCart] = useLocalStorage('campuseats-cart', [])
  const [recentlyViewed, setRecentlyViewed] = useState([])

  useEffect(() => {
    if (!user) {
      setRecentlyViewed([])
      return
    }
    const unsubscribe = subscribeToRecentlyViewed(
      user.uid,
      setRecentlyViewed,
      (err) => console.error('Could not load recently viewed:', err),
    )
    return unsubscribe
  }, [user])

  const addToCart = useCallback(
    (item) => {
      setCart((prevCart) => {
        const existing = prevCart.find((line) => line.item.id === item.id)
        if (existing) {
          return prevCart.map((line) =>
            line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line,
          )
        }
        return [...prevCart, { item, qty: 1 }]
      })
    },
    [setCart],
  )

  const changeQty = useCallback(
    (itemId, delta) => {
      setCart((prevCart) =>
        prevCart
          .map((line) =>
            line.item.id === itemId ? { ...line, qty: line.qty + delta } : line,
          )
          .filter((line) => line.qty > 0),
      )
    },
    [setCart],
  )

  const removeFromCart = useCallback(
    (itemId) => {
      setCart((prevCart) => prevCart.filter((line) => line.item.id !== itemId))
    },
    [setCart],
  )

  // TODO 1
  const clearCart = useCallback(() => {
    setCart([])
  }, [setCart])

  const addViewedItem = useCallback(
    (item) => {
      if (!user) return
      // Strip any undefined fields so Firestore setDoc never rejects the item
      const cleanItem = Object.fromEntries(
        Object.entries(item).filter(([, value]) => value !== undefined),
      )
      const next = addRecentItem(recentlyViewed, cleanItem, 5)

      saveRecentlyViewed(user.uid, next).catch((err) =>
        console.error('Could not save recently viewed:', err),
      )
    },
    [user, recentlyViewed],
  )

  const clearViewedItems = useCallback(() => {
    if (!user) return
    clearRecentlyViewed(user.uid).catch((err) =>
      console.error('Could not clear recently viewed:', err),
    )
  }, [user])

  const value = useMemo(() => {
    const count = cart.reduce((sum, line) => sum + line.qty, 0)
    const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)
    return {
      cart,
      count,
      total,
      recentlyViewed,
      addToCart,
      changeQty,
      removeFromCart,
      clearCart,
      addViewedItem,
      clearViewedItems,
    }
  }, [
    cart,
    recentlyViewed,
    addToCart,
    changeQty,
    removeFromCart,
    clearCart,
    addViewedItem,
    clearViewedItems,
  ])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}