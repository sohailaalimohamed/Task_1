"use client";

import { useFormStatus } from "react-dom";

export function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button className="button button-primary publish-button" type="submit" disabled={pending}>
      {pending ? "Publishing..." : "Publish Post"}
      <span aria-hidden="true">{pending ? "◌" : "↗"}</span>
    </button>
  );
}
