import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="dashboard-home">
      <p className="eyebrow"><span className="eyebrow-dot" /> MONDAY, YOUR NEXT CHAPTER</p>
      <h1>Good ideas look<br />good on <span>you.</span></h1>
      <p className="content-lede">Your creative space is ready. Take a breath, find a spark, and make something that feels like you.</p>
      <div className="dashboard-cards"><Link className="dashboard-card" href="/blog/first-post"><span className="card-icon">↗</span><span className="eyebrow">A PLACE TO BEGIN</span><h2>Read a field note</h2><p>A few thoughts on getting started, even when you’re not quite ready.</p><span className="card-action">Open the journal →</span></Link><Link className="dashboard-card card-accent" href="/about"><span className="card-icon">✳</span><span className="eyebrow">A PLACE TO BELONG</span><h2>Meet your community</h2><p>We’re making room for curious minds and works in progress.</p><span className="card-action">Get to know us →</span></Link></div>
    </div>
  );
}
