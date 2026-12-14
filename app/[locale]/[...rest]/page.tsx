import { notFound } from 'next/navigation'

/** Any unknown path inside a locale renders the site-styled 404 (with header and footer) and a 404 status. */
export default function CatchAll() {
  notFound()
}
