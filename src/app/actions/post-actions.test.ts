import { beforeEach, describe, expect, it, vi, type Mock } from "vitest";
import type { Session } from "next-auth";
import { auth } from "@/auth";
import { createPost } from "@/app/actions/post-actions";
import { insertPublishedPost } from "@/lib/posts-store";
import { revalidatePath, updateTag } from "next/cache";

vi.mock("@/auth", () => ({ auth: vi.fn() }));
vi.mock("@/lib/posts-store", () => ({ insertPublishedPost: vi.fn() }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn(), updateTag: vi.fn() }));

const mockAuth = auth as unknown as Mock<() => Promise<Session | null>>;

function makeFormData(title: string, content: string) {
  const formData = new FormData();
  formData.set("title", title);
  formData.set("content", content);
  return formData;
}

function authenticateAsEditor() {
  mockAuth.mockResolvedValue({
    user: {
      id: "editor-123",
      name: "Test Editor",
      email: "editor@example.com",
      role: "EDITOR",
    },
    expires: "2099-01-01T00:00:00.000Z",
  });
}

describe("createPost Server Action boundary", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("rejects unauthenticated users before calling the post store", async () => {
    mockAuth.mockResolvedValue(null);

    const result = await createPost(null, makeFormData("A valid title", "A sufficiently long post body."));

    expect(result.message).toBe("You need an editor account to publish a post.");
    expect(insertPublishedPost).not.toHaveBeenCalled();
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it("returns Zod field errors without inserting invalid data", async () => {
    authenticateAsEditor();

    const result = await createPost(null, makeFormData("Hi", "short"));

    expect(result.errors).toEqual({
      title: ["Title must be at least 3 characters"],
      content: ["Content must be at least 10 characters"],
    });
    expect(insertPublishedPost).not.toHaveBeenCalled();
    expect(updateTag).not.toHaveBeenCalled();
  });

  it("inserts a valid post for the authenticated author and revalidates feeds", async () => {
    authenticateAsEditor();

    const result = await createPost(
      null,
      makeFormData("  A valid title  ", "  This is a sufficiently long post body.  "),
    );

    expect(result).toEqual({ success: true, errors: {} });
    expect(insertPublishedPost).toHaveBeenCalledWith(
      { title: "A valid title", content: "This is a sufficiently long post body." },
      "editor-123",
    );
    expect(updateTag).toHaveBeenCalledWith("posts");
    expect(revalidatePath).toHaveBeenCalledWith("/dashboard/posts");
    expect(revalidatePath).toHaveBeenCalledWith("/blog");
  });
});
