import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react'
import {
  MAX_QUANTITY,
  cartReducer,
  getCount,
  getLines,
  getTotal,
  lineKey,
  sanitizeCart,
} from '../utils/cart.js'

const STORAGE_KEY = 'nikkima-carrito-v1'
const CartContext = createContext(null)

function loadCart() {
  try {
    return sanitizeCart(JSON.parse(localStorage.getItem(STORAGE_KEY)))
  } catch {
    return [] // almacenamiento bloqueado o datos dañados
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, loadCart)
  const [isOpen, setOpen] = useState(false)
  const [notice, setNotice] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* el carrito sigue funcionando sin guardarse */
    }
  }, [items])

  useEffect(() => {
    if (!notice) return undefined
    const timer = setTimeout(() => setNotice(null), 3500)
    return () => clearTimeout(timer)
  }, [notice])

  const openCart = useCallback(() => {
    setNotice(null)
    setOpen(true)
  }, [])
  const closeCart = useCallback(() => setOpen(false), [])
  // Devuelve false si esa línea ya tiene la cantidad máxima.
  const addItem = useCallback(
    (serviceId, length = null, message = '') => {
      const key = lineKey(serviceId, length)
      const full = items.some(
        (item) => lineKey(item.serviceId, item.length) === key && item.quantity >= MAX_QUANTITY,
      )
      if (!full) dispatch({ type: 'add', serviceId, length })
      const text = full ? `Máximo ${MAX_QUANTITY} por servicio. Para más, indícalo por WhatsApp.` : message
      if (text) setNotice({ id: Date.now(), message: text })
      return !full
    },
    [items],
  )

  const value = useMemo(() => {
    const lines = getLines(items)
    return {
      lines,
      total: getTotal(lines),
      count: getCount(items),
      dispatch,
      addItem,
      isOpen,
      openCart,
      closeCart,
      notice,
    }
  }, [items, addItem, isOpen, openCart, closeCart, notice])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
