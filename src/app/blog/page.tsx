import Link from "next/link";
import { getFeaturedCreators, getPostFeed } from "@/lib/posts";

export default async function BlogPage() {
  const [posts, creators] = await Promise.all([getPostFeed(), getFeaturedCreators()]);

  return (
    <section className="blog-page">
      <div className="blog-heading">
        <div>
          <p className="eyebrow"><span className="eyebrow-dot" /> IDEAS, NOTES &amp; IN PROGRESS</p>
          <h1>The <span>CreatorHub</span><br />journal.</h1>
        </div>
        <p className="blog-intro">Field notes for making good things, finding your people, and staying curious along the way.</p>
      </div>

      <div className="blog-content-grid">
        <div className="post-list">
          {posts.map((post, index) => (
            <article className="post-card" key={post.slug}>
              <div className={`post-art post-art-${index + 1}`} aria-hidden="true"><span>{String(index + 1).padStart(2, "0")}</span><span className="post-art-star">✳</span></div>
              <div className="post-card-copy">
                <p className="post-meta">{post.category} <span>·</span> {post.readingTime} MIN READ</p>
                <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
                <p>{post.excerpt}</p>
                <div className="post-byline"><span className="byline-avatar">{post.author.split(" ").map((part) => part[0]).join("")}</span><span>{post.author}</span><time dateTime={post.publishedAt}>{new Date(`${post.publishedAt}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</time></div>
              </div>
            </article>
          ))}
        </div>

        <aside className="creator-panel">
          <p className="eyebrow">PEOPLE TO KNOW</p>
          <h2>Good company<br />makes good work.</h2>
          <div className="creator-list">
            {creators.map((creator) => (
              <div className="creator-row" key={creator.id}>
                <span className="creator-avatar" style={{ backgroundColor: creator.color }}>{creator.initials}</span>
                <span><strong>{creator.name}</strong><small>{creator.specialty}</small></span>
                <span className="creator-arrow" aria-hidden="true">↗</span>
              </div>
            ))}
          </div>
          <p className="creator-note">There’s always room for one more curious mind.</p>
        </aside>
      </div>
    </section>
  );
}
