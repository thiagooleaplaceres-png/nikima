import CartDrawer from './components/CartDrawer.jsx'
import CartNotices from './components/CartNotices.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Gallery from './components/Gallery.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#servicios">
        Saltar a los servicios
      </a>
      <Header />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <CartNotices />
      <CartDrawer />
    </>
  )
}
