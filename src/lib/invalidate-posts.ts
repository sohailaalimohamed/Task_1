import { revalidateTag } from "next/cache";

/** Call from a Server Action or Route Handler after post content changes. */
export async function purgePostsCache(): Promise<void> {
  revalidateTag("posts", "hours");
}
