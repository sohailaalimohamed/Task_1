import { expect, test } from "@playwright/test";

test.describe("CreatorHub publishing flow", () => {
  test.setTimeout(60_000);

  test("an authenticated editor can publish a post", async ({ page }) => {
    await page.goto("/api/auth/signin?callbackUrl=%2Fdashboard");
    await page.getByLabel("Email").fill("editor@creatorhub.dev");
    await page.getByLabel("Password").fill("editor123");
    await page.getByRole("button", { name: /sign in with credentials/i }).click();

    await expect(page).toHaveURL(/\/dashboard(?:\?.*)?$/);
    await page.goto("/dashboard/posts");

    const uniqueTitle = `Automated Post ${Date.now()}`;
    await page.getByRole("textbox", { name: "Title" }).fill(uniqueTitle);
    await page.getByRole("textbox", { name: "Your note" }).fill(
      "This post was published through the CreatorHub Playwright end-to-end test.",
    );
    await page.getByRole("button", { name: /publish post/i }).click();

    await expect(page.getByRole("status").filter({ hasText: /out in the world/i })).toBeVisible();
    await expect(page.getByRole("row").filter({ hasText: uniqueTitle })).toBeVisible();
  });
});
