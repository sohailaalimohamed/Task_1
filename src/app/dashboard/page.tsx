import Link from "next/link";
import { getUserStats } from "@/lib/dashboard";
import { getPostFeed } from "@/lib/posts";

export default async function DashboardPage() {
  const [stats, posts] = await Promise.all([getUserStats(), getPostFeed()]);
  const latestPosts = posts.slice(0, 2);

  return (
    <div className="dashboard-home">
      <p className="eyebrow"><span className="eyebrow-dot" /> MONDAY, YOUR NEXT CHAPTER</p>
      <h1>Good ideas look<br />good on <span>you.</span></h1>
      <p className="content-lede">Your creative space is ready. Take a breath, find a spark, and make something that feels like you.</p>
      <div className="stats-grid" aria-label="Creator statistics">
        <div className="stat-card"><span className="stat-label">PUBLISHED NOTES</span><strong>{stats.publishedPosts}</strong><span className="stat-hint">ideas out in the world</span></div>
        <div className="stat-card"><span className="stat-label">MONTHLY READERS</span><strong>{stats.monthlyReaders.toLocaleString()}</strong><span className="stat-hint">people finding your work</span></div>
        <div className="stat-card"><span className="stat-label">SAVED IDEAS</span><strong>{stats.savedIdeas}</strong><span className="stat-hint">for a later spark</span></div>
      </div>
      <div className="dashboard-lower">
        <section className="dashboard-recent"><div className="dashboard-section-heading"><div><p className="eyebrow">FRESH FROM THE JOURNAL</p><h2>Latest notes</h2></div><Link href="/dashboard/posts">Manage posts <span aria-hidden="true">→</span></Link></div>
          {latestPosts.map((post) => <Link className="recent-post" href={`/blog/${post.slug}`} key={post.slug}><span><small>{post.category}</small><strong>{post.title}</strong></span><span aria-hidden="true">↗</span></Link>)}
        </section>
        <div className="dashboard-cards dashboard-quick-links"><Link className="dashboard-card" href="/blog"><span className="card-icon">↗</span><span className="eyebrow">A PLACE TO BEGIN</span><h2>Read a field note</h2><p>A few thoughts on getting started, even when you’re not quite ready.</p><span className="card-action">Open the journal →</span></Link><Link className="dashboard-card card-accent" href="/about"><span className="card-icon">✳</span><span className="eyebrow">A PLACE TO BELONG</span><h2>Meet your community</h2><p>We’re making room for curious minds and works in progress.</p><span className="card-action">Get to know us →</span></Link></div>
      </div>
    </div>
  );
}
