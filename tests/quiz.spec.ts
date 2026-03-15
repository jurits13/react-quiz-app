import { test, expect } from "@playwright/test";

test.describe("Quiz app", () => {
  test("opens the app and shows the first question", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { name: "My Quiz" })).toBeVisible();
    await expect(
      page.getByRole("heading", {
        name: "What is the estimated population of Estonia in 2026?",
      })
    ).toBeVisible();

    await expect(
      page.getByRole("button", { name: "1,363,000" })
    ).toBeVisible();
  });

  test("answers a correct question and shows correct feedback", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "1,363,000" }).click();

    await expect(page.getByText("Correct answer!")).toBeVisible();
    await expect(page.getByRole("button", { name: "Next" })).toBeVisible();
  });

  test("answers a wrong question and shows incorrect feedback", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "1,544,000" }).click();

    await expect(
      page.getByText("Incorrect! The correct answer was: 1,363,000")
    ).toBeVisible();
  });

  test("completes the full quiz and checks final result", async ({ page }) => {
    await page.goto("/");

    // q1 correct
    await page.getByRole("button", { name: "1,363,000" }).click();
    await page.getByRole("button", { name: "Next" }).click();

    // q2 wrong
    await page.getByRole("button", { name: "15,6%" }).click();
    await page.getByRole("button", { name: "Next" }).click();

    // q3 correct
    await page.getByRole("button", { name: "2,150 euros" }).click();
    await page.getByRole("button", { name: "Next" }).click();

    // q4 wrong
    await page.getByRole("button", { name: "11,2%" }).click();
    await page.getByRole("button", { name: "Next" }).click();

    // q5 correct
    await page.getByRole("button", { name: "4,8%" }).click();
    await page.getByRole("button", { name: "Next" }).click();

    // q6 wrong
    await page.getByRole("button", { name: "5,8%" }).click();
    await page.getByRole("button", { name: "Next" }).click();

    await expect(
      page.getByRole("heading", { name: "Quiz Results" })
    ).toBeVisible();

    await expect(page.getByText(/Your Score:\s*3\s*\/\s*6/)).toBeVisible();
    await expect(page.getByText("Keep practicing!")).toBeVisible();

    await expect(page.getByRole("table")).toBeVisible();
    await expect(page.getByRole("row")).toHaveCount(7); // 1 header + 6 answers
  });

  test("score increases after correct answer", async ({ page }) => {
    await page.goto("/");
  
    // initial score
    await expect(page.getByText(/Score:\s*0\s*\/\s*6/)).toBeVisible();
  
    // answer correctly
    await page.getByRole("button", { name: "1,363,000" }).click();
  
    // score should update
    await expect(page.getByText(/Score:\s*1\s*\/\s*6/)).toBeVisible();
  });

  test("restart button resets the quiz", async ({ page }) => {
    await page.goto("/");

    // Finish quiz quickly with all correct answers
    await page.getByRole("button", { name: "1,363,000" }).click();
    await page.getByRole("button", { name: "Next" }).click();

    await page.getByRole("button", { name: "19,5%" }).click();
    await page.getByRole("button", { name: "Next" }).click();

    await page.getByRole("button", { name: "2,150 euros" }).click();
    await page.getByRole("button", { name: "Next" }).click();

    await page.getByRole("button", { name: "13,2%" }).click();
    await page.getByRole("button", { name: "Next" }).click();

    await page.getByRole("button", { name: "4,8%" }).click();
    await page.getByRole("button", { name: "Next" }).click();

    await page.getByRole("button", { name: "6,4%" }).click();
    await page.getByRole("button", { name: "Next" }).click();

    await page.getByRole("button", { name: "Try Again" }).click();

    await expect(
      page.getByRole("heading", {
        name: "What is the estimated population of Estonia in 2026?",
      })
    ).toBeVisible();

    await expect(
      page.getByRole("heading", { name: "Quiz Results" })
    ).not.toBeVisible();
  });
});