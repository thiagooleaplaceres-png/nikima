import { ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/cart.js'

// Aviso al agregar un servicio y, en móviles, barra inferior con el total.
export default function CartNotices() {
  const { count, total, openCart, notice, isOpen } = useCart()

  return (
    <div className="notices">
      <div role="status" aria-live="polite">
        {notice && !isOpen && (
          <div key={notice.id} className="toast">
            <span>{notice.message}</span>
            <button type="button" onClick={openCart}>
              Ver carrito
            </button>
          </div>
        )}
      </div>
      {count > 0 && (
        <button type="button" className="cart-bar" onClick={openCart}>
          <ShoppingBag size={20} aria-hidden="true" />
          <span>Ver carrito ({count})</span>
          <strong>{formatPrice(total)}</strong>
        </button>
      )}
    </div>
  )
}
