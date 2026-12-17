import { Link } from 'react-router'
import Page from '../components/layout/Page'
import { ArrowLeft } from '../components/ui/Icons'

export default function NotFound() {
  return (
    <Page title="Page not found">
      <section className="shell flex min-h-[70svh] flex-col justify-end pb-24 pt-32">
        <p className="eyebrow text-graphite">404</p>
        <h1 className="title text-title mt-5 max-w-[16ch] font-semibold">Nothing on the bench here.</h1>
        <Link to="/" className="btn btn-solid mt-10 self-start">
          <ArrowLeft size={16} /> Back to work
        </Link>
      </section>
    </Page>
  )
}
