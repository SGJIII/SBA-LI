import Link from "next/link";

export default function NotFound() {
  return <main className="thank-you-page"><p className="eyebrow">404</p><h1>That page is not on this shoreline.</h1><p>The requested resource could not be found.</p><Link className="button-link" href="/">Return home</Link></main>;
}
