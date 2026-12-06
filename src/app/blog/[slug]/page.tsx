type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;

  return (
    <article className="content-page article-page">
      <p className="eyebrow"><span className="eyebrow-dot" /> FROM THE CREATORHUB JOURNAL</p>
      <p className="article-label">FIELD NOTE 001 <span>·</span> 4 MIN READ</p>
      <h1>Small steps make<br />big <span>things happen.</span></h1>
      <p className="content-lede">Every creative journey begins the same way: with a thought you can’t quite shake. Give it a little room and see where it takes you.</p>
      <div className="article-body"><p className="article-slug">Current article: <strong>{slug}</strong></p><p>You don’t need a perfect plan to begin. You need a place to start, a little curiosity, and the patience to keep going when the first version looks nothing like the picture in your head.</p><p>That’s what CreatorHub is for: making the first step feel smaller, and the possibilities feel a little closer.</p></div>
    </article>
  );
}
