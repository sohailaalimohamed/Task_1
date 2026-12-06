import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found-page">
      <span className="not-found-number">404</span>
      <p className="eyebrow"><span className="eyebrow-dot" /> A LITTLE OFF THE MAP</p>
      <h1>This page took<br />the <span>scenic route.</span></h1>
      <p className="content-lede">We couldn’t find the page you were looking for. Let’s get you back to something good.</p>
      <Link className="button button-primary" href="/">Back to CreatorHub <span aria-hidden="true">↗</span></Link>
    </section>
  );
}
