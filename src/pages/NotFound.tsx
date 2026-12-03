import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="py-24">
      <h1 className="font-display text-4xl font-extrabold">This page is not here</h1>
      <p className="mt-3 max-w-md text-ink-soft dark:text-paper/75">
        The café may have been removed, or the link is wrong. Go back to the directory to keep browsing.
      </p>
      <Link to="/" className="btn-primary mt-6">
        Back to all cafés
      </Link>
    </div>
  )
}
