import Link from "next/link";

const features = [
  { number: "01", title: "Find your people", copy: "Meet makers who get what it takes to bring a good idea to life." },
  { number: "02", title: "Make the work", copy: "Build a creative practice with resources made for the messy middle." },
  { number: "03", title: "Grow together", copy: "Share what you learn and help the next creator take their first step." },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> A community for the creatively curious</p>
          <h1>Your next idea<br />starts <span>right here.</span></h1>
          <p className="hero-description">A place to find inspiration, share what you make, and grow alongside people who get it.</p>
          <div className="hero-actions"><Link className="button button-primary" href="/about">Get to know us <span aria-hidden="true">↗</span></Link><Link className="text-link" href="/blog/first-post">Read the journal <span aria-hidden="true">→</span></Link></div>
          <div className="community-note"><div className="avatar-stack"><span>J</span><span>M</span><span>A</span><span>+</span></div><p><strong>Good things happen here.</strong><br />Come make something with us.</p></div>
        </div>
        <div className="hero-art" aria-label="Abstract composition of colorful shapes representing creative ideas" role="img">
          <div className="art-grid" />
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-sun" /><div className="art-card"><span className="card-kicker">MAKE SPACE</span><span className="card-title">for<br />wonder.</span><span className="card-star">✳</span></div>
          <span className="art-caption">A COMMUNITY IN THE MAKING <span>✳</span></span>
          <span className="art-index">01 — 03</span>
        </div>
      </section>
      <section className="features-section">
        <div className="section-heading"><p className="eyebrow">THE CREATORHUB WAY</p><h2>Make a little room<br />for <span>what’s next.</span></h2></div>
        <div className="feature-list">{features.map((feature) => <article className="feature" key={feature.number}><span className="feature-number">{feature.number}</span><div><h3>{feature.title}</h3><p>{feature.copy}</p></div><span className="feature-arrow" aria-hidden="true">↗</span></article>)}</div>
      </section>
      <section className="closing-banner"><p>YOUR IDEAS ARE WELCOME HERE</p><Link href="/dashboard">Step inside <span aria-hidden="true">↗</span></Link></section>
    </>
  );
}
