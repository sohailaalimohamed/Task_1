import { describe, expect, it } from "vitest";
import { PostSchema } from "@/lib/schemas/post";

describe("PostSchema", () => {
  it("accepts a valid title and post body", () => {
    const result = PostSchema.safeParse({
      title: "A valid title",
      content: "This is a sufficiently long post body.",
    });

    expect(result.success).toBe(true);
  });

  it("trims surrounding whitespace before returning parsed values", () => {
    const result = PostSchema.safeParse({
      title: "  A valid title  ",
      content: "  This is a sufficiently long post body.  ",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toEqual({
        title: "A valid title",
        content: "This is a sufficiently long post body.",
      });
    }
  });

  it("returns the exact minimum-length message for a short title", () => {
    const result = PostSchema.safeParse({ title: "Hi", content: "A sufficiently long body." });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.title).toContain(
        "Title must be at least 3 characters",
      );
    }
  });

  it("reports field errors for an empty object without throwing", () => {
    expect(() => PostSchema.safeParse({})).not.toThrow();

    const result = PostSchema.safeParse({});
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors).toMatchObject({
        title: ["Invalid input: expected string, received undefined"],
        content: ["Invalid input: expected string, received undefined"],
      });
    }
  });
});
