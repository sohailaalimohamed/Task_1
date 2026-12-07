export default function BlogLoading() {
  return (
    <section className="blog-page blog-loading" aria-label="Loading the journal" aria-busy="true">
      <div className="blog-heading">
        <div><div className="skeleton skeleton-eyebrow" /><div className="skeleton skeleton-blog-title" /></div>
        <div className="skeleton skeleton-blog-intro" />
      </div>
      <div className="blog-content-grid">
        <div className="post-list">
          {[0, 1, 2].map((item) => (
            <div className="post-card blog-skeleton-card" key={item}>
              <div className="skeleton skeleton-post-art" />
              <div className="post-card-copy"><div className="skeleton skeleton-post-meta" /><div className="skeleton skeleton-post-title" /><div className="skeleton skeleton-post-copy" /><div className="skeleton skeleton-byline" /></div>
            </div>
          ))}
        </div>
        <div className="skeleton skeleton-creator-panel" />
      </div>
    </section>
  );
}
