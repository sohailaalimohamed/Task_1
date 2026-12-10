"use client";

import { useActionState, useOptimistic } from "react";
import { createPost, type CreatePostState } from "@/app/actions/post-actions";
import { SubmitButton } from "@/components/forms/submit-button";
import type { Post } from "@/lib/posts";

type OptimisticPost = Post & { optimistic?: boolean };

type CreatePostFormProps = {
  posts: Post[];
  showArchive?: boolean;
};

const initialState: CreatePostState | null = null;

export function CreatePostForm({ posts, showArchive = true }: CreatePostFormProps) {
  const [state, formAction] = useActionState(createPost, initialState);
  const [visiblePosts, addOptimisticPost] = useOptimistic<OptimisticPost[], OptimisticPost>(
    posts,
    (currentPosts, optimisticPost) => [optimisticPost, ...currentPosts],
  );

  async function handleSubmit(formData: FormData) {
    const title = String(formData.get("title") ?? "").trim();
    const content = String(formData.get("content") ?? "").trim();

    if (title.length >= 3 && title.length <= 100 && content.length >= 10) {
      addOptimisticPost({
        slug: `saving-${Date.now()}`,
        title,
        excerpt: content.length > 150 ? `${content.slice(0, 147)}…` : content,
        content,
        category: "Community",
        author: "You",
        publishedAt: new Date().toISOString().slice(0, 10),
        readingTime: Math.max(1, Math.ceil(content.split(/\s+/).length / 200)),
        optimistic: true,
      });
    }

    await formAction(formData);
  }

  return (
    <div className={showArchive ? "post-manager" : "space-y-4"}>
      <form className="create-post-form" action={handleSubmit} noValidate>
        <div className="form-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT FIELD NOTE</p>
            <h2>Start with an idea.</h2>
          </div>
          <span className="form-spark" aria-hidden="true">✳</span>
        </div>

        {state?.success && <p className="form-success" role="status">Your post is out in the world. Nice work.</p>}
        {state?.message && <p className="field-error" role="alert">{state.message}</p>}

        <div className="form-field">
          <label htmlFor="post-title">Title</label>
          <input id="post-title" name="title" type="text" placeholder="Give your idea a name" required minLength={3} maxLength={100} aria-invalid={Boolean(state?.errors?.title)} aria-describedby={state?.errors?.title ? "post-title-error" : undefined} />
          {state?.errors?.title && <p className="field-error" id="post-title-error" role="alert">{state.errors.title[0]}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="post-content">Your note</label>
          <textarea id="post-content" name="content" placeholder="What would you like to share?" required minLength={10} rows={6} aria-invalid={Boolean(state?.errors?.content)} aria-describedby={state?.errors?.content ? "post-content-error" : undefined} />
          {state?.errors?.content && <p className="field-error" id="post-content-error" role="alert">{state.errors.content[0]}</p>}
        </div>

        <div className="form-footer"><p>Your draft is checked before it’s published.</p><SubmitButton /></div>
      </form>

      {showArchive ? <section className="managed-posts" aria-live="polite" aria-relevant="additions">
        <div className="managed-posts-heading"><div><p className="eyebrow">YOUR CREATORHUB ARCHIVE</p><h2>Published notes <span>{visiblePosts.length}</span></h2></div></div>
        <div className="managed-post-list">
          {visiblePosts.map((post) => (
            <article className={`managed-post${post.optimistic ? " managed-post-optimistic" : ""}`} key={post.slug}>
              <div><span className="managed-post-category">{post.optimistic ? "Saving…" : post.category}</span><h3>{post.title}</h3><p>{post.excerpt}</p></div>
              <span className="managed-post-arrow" aria-hidden="true">{post.optimistic ? "◌" : "↗"}</span>
            </article>
          ))}
        </div>
      </section> : visiblePosts[0]?.optimistic ? (
        <p className="rounded-lg border border-dashed border-primary/40 bg-primary/5 px-4 py-3 text-xs text-muted-foreground" role="status">
          Publishing “{visiblePosts[0].title}” to your archive...
        </p>
      ) : null}
    </div>
  );
}
