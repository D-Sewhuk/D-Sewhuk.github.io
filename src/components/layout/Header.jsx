import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useCallback, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { beyond } from '../../data/beyond'
import { site } from '../../data/site'
import { EASE } from '../../lib/motion'
import Magnetic from '../ui/Magnetic'
import MobileMenu from './MobileMenu'

function NavLink({ to, active, children }) {
  return (
    <Link
      to={to}
      aria-current={active ? 'page' : undefined}
      className="group relative py-2 text-[15px] font-medium tracking-tight"
    >
      {children}
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 bottom-1 h-px origin-left bg-current transition-transform duration-500 ease-out-expo ${
          active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
        }`}
      />
    </Link>
  )
}

export default function Header() {
  const { pathname, hash } = useLocation()
  const { scrollY } = useScroll()
  const onBeyond = pathname.startsWith('/about/') || (pathname === '/about' && hash === '#beyond')
  const [menuOpen, setMenuOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  // Hide on scroll down, reveal on scroll up.
  useMotionValueEvent(scrollY, 'change', (y) => {
    const previous = scrollY.getPrevious() ?? 0
    setScrolled(y > 8)
    setHidden(y > previous && y > 160)
  })

  const onLogoClick = () => {
    if (pathname === '/') window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          scrolled ? 'border-line bg-paper/85 backdrop-blur-md' : 'border-transparent bg-paper/0'
        }`}
        animate={{ y: hidden && !menuOpen ? '-100%' : '0%' }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        <div className="shell flex h-16 items-center justify-between md:h-20">
          <Link to="/" onClick={onLogoClick} className="flex items-baseline gap-3" aria-label={`${site.name}, home`}>
            <span className="text-[15px] font-semibold uppercase tracking-[0.04em]">{site.name}</span>
            <span className="eyebrow-mono hidden text-graphite sm:inline">{site.role}</span>
          </Link>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-7 lg:gap-9">
              <li>
                <NavLink to="/#work" active={pathname === '/' || pathname.startsWith('/work')}>
                  Work
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" active={pathname === '/about' && !onBeyond}>
                  About
                </NavLink>
              </li>
              <li>
                <NavLink to="/about#beyond" active={onBeyond}>
                  {beyond.title}
                </NavLink>
              </li>
              <li>
                <Magnetic>
                  <a href={`mailto:${site.email}`} className="btn btn-solid">
                    Contact
                  </a>
                </Magnetic>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            className="-mr-2.5 flex size-11 flex-col items-center justify-center gap-1.5 md:hidden"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <span className="h-px w-6 bg-current" />
            <span className="h-px w-6 bg-current" />
          </button>
        </div>
      </motion.header>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  )
}
