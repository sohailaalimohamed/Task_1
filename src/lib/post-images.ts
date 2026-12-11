const postImages: Record<string, string> = {
  "first-post": "/images/posts/first-post.jpg",
  "make-space-for-wonder": "/images/posts/make-space-for-wonder.jpg",
};

export function getPostImage(slug: string): string {
  return postImages[slug] ?? "/images/posts/make-space-for-wonder.jpg";
}
