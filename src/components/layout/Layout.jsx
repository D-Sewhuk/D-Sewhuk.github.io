import Footer from './Footer'
import Header from './Header'

export default function Layout({ children }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="btn btn-solid sr-only fixed left-4 top-4 z-[70] focus:not-sr-only"
      >
        Skip to content
      </a>
      <Header />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  )
}
