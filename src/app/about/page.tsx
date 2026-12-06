import Link from "next/link";

export default function AboutPage() {
  return (
    <section className="content-page">
      <p className="eyebrow"><span className="eyebrow-dot" /> A NOTE FROM CREATORHUB</p>
      <h1>Creativity grows<br />when we <span>share it.</span></h1>
      <p className="content-lede">CreatorHub is a friendly corner of the internet for people who are curious enough to start, brave enough to share, and generous enough to grow together.</p>
      <div className="about-card"><span className="about-star">✳</span><div><p className="eyebrow">OUR LITTLE PROMISE</p><h2>There’s no such thing as a finished creative.</h2><p>We believe the best ideas get better when they’re out in the world. So we’re making space for the experiments, the questions, the happy accidents, and everything still becoming.</p></div></div>
      <Link className="button button-primary" href="/dashboard">Come on in <span aria-hidden="true">↗</span></Link>
    </section>
  );
}
