import { CreatePostForm } from "@/components/forms/create-post-form";
import { getPostFeed } from "@/lib/posts";

export default async function DashboardPostsPage() {
  const posts = await getPostFeed();

  return (
    <div className="dashboard-home posts-page">
      <p className="eyebrow"><span className="eyebrow-dot" /> YOUR STUDIO / POSTS</p>
      <h1>Make it <span>yours.</span></h1>
      <p className="content-lede">Put a thought into words and send it out to your corner of CreatorHub.</p>
      <CreatePostForm posts={posts} />
    </div>
  );
}
