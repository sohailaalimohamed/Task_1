import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createPost, type CreatePostState } from "@/app/actions/post-actions";
import { CreatePostForm } from "@/components/forms/create-post-form";

vi.mock("@/app/actions/post-actions", () => ({ createPost: vi.fn() }));

describe("CreatePostForm integration", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows server field errors accessibly after a user submits invalid input", async () => {
    const user = userEvent.setup();
    vi.mocked(createPost).mockResolvedValue({
      errors: { title: ["Title must be at least 3 characters"] },
    });

    render(<CreatePostForm posts={[]} />);

    const title = screen.getByRole("textbox", { name: "Title" });
    const note = screen.getByRole("textbox", { name: "Your note" });
    const form = title.closest("form");
    expect(form).toHaveAttribute("novalidate");

    await user.type(title, "Hi");
    await user.type(note, "This note is long enough.");
    await user.click(screen.getByRole("button", { name: /publish post/i }));

    const error = await screen.findByText("Title must be at least 3 characters");
    expect(error).toBeInTheDocument();
    expect(error).toHaveAttribute("role", "alert");
    expect(title).toHaveAttribute("aria-invalid", "true");
    expect(title).toHaveAttribute("aria-describedby", "post-title-error");
  });

  it("disables the submit button and shows pending feedback while publishing", async () => {
    const user = userEvent.setup();
    let finishAction: ((state: CreatePostState) => void) | undefined;
    vi.mocked(createPost).mockImplementation(
      () => new Promise<CreatePostState>((resolve) => { finishAction = resolve; }),
    );

    render(<CreatePostForm posts={[]} />);

    await user.type(screen.getByRole("textbox", { name: "Title" }), "A valid post title");
    await user.type(screen.getByRole("textbox", { name: "Your note" }), "This note has enough content to pass validation.");

    const submit = screen.getByRole("button", { name: /publish post/i });
    await user.click(submit);

    expect(await screen.findByRole("button", { name: /publishing/i })).toBeDisabled();

    await act(async () => {
      finishAction?.({ success: true, errors: {} });
    });
    expect(await screen.findByRole("status")).toHaveTextContent(/out in the world/i);
  });
});
