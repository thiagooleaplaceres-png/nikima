import { Menu, ShoppingBag, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { SITE } from '../data/site.js'
import { useCart } from '../context/CartContext.jsx'
import BookButton from './BookButton.jsx'

const LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#galeria', label: 'Galería' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Header() {
  const { count, openCart } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef(null)
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      toggleRef.current?.focus()
    }
    const onOutside = (event) => {
      if (!event.target.closest('.header')) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onOutside)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onOutside)
    }
  }, [menuOpen])

  return (
    <header className="header">
      <div className="container header__bar">
        <a className="wordmark" href="#inicio" onClick={closeMenu}>
          {SITE.name}
        </a>

        <nav id="menu" className={`nav${menuOpen ? ' nav--open' : ''}`} aria-label="Principal">
          <ul>
            {LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <BookButton className="button button--primary nav__cta" onClick={closeMenu} />
        </nav>

        <div className="header__actions">
          <button
            type="button"
            className="icon-button cart-button"
            onClick={() => {
              closeMenu()
              openCart()
            }}
            aria-label={`Abrir carrito: ${count} ${count === 1 ? 'servicio' : 'servicios'}`}
          >
            <ShoppingBag size={22} aria-hidden="true" />
            {count > 0 && (
              <span key={count} className="cart-button__badge" aria-hidden="true">
                {count}
              </span>
            )}
          </button>
          <button
            ref={toggleRef}
            type="button"
            className="icon-button menu-button"
            aria-expanded={menuOpen}
            aria-controls="menu"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  )
}
