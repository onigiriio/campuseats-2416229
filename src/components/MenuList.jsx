import { useCart } from '../hooks/useCart.js'
import MenuItemCard from './MenuItemCard.jsx'

function MenuList({ items, onView }) {
  const { addToCart, addViewedItem } = useCart()

  if (items.length === 0) {
    return <p className="muted">No items on this menu yet.</p>
  }

  return (
    <div className="grid">
      {items.map((item) => (
        <MenuItemCard
          key={item.id}
          item={item}
          onAdd={addToCart}
          onView={onView ?? addViewedItem}
        />
      ))}
    </div>
  )
}

export default MenuList