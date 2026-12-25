import { test, expect } from "@playwright/test";
import { clinic } from "../lib/clinic";
import { localDate } from "../lib/booking";

test("navigation, service and team views, reviews, FAQ, contact and assistant", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
  await page.evaluate(() => document.fonts.ready);
  await page
    .locator(".hero-photo > img")
    .evaluate((img: HTMLImageElement) => img.decode());
  await page.screenshot({ path: testInfo.outputPath("home.png") });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  const mobile = testInfo.project.name !== "desktop";
  for (const [label, id] of clinic.nav) {
    if (mobile)
      await page.getByRole("button", { name: "Open navigation" }).click();
    const nav = page.getByRole("navigation", {
      name: mobile ? "Mobile navigation" : "Main navigation",
    });
    await nav.getByRole("link", { name: label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp("#" + id + "$"));
  }
  await page.getByRole("link", { name: "Explore Treatments" }).click();
  await page.getByRole("button", { name: "View all services" }).click();
  for (const service of clinic.services) {
    const trigger = page.getByRole("button", {
      name: "Learn more about " + service.name,
    });
    await trigger.click();
    await expect(
      page.getByRole("dialog").getByRole("heading", { name: service.name }),
    ).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
  }
  await page.getByRole("button", { name: "Show fewer services" }).click();
  await page.getByRole("link", { name: "Meet Our Team" }).click();
  for (const d of clinic.team) {
    await page
      .getByRole("button", { name: "View profile for " + d.name })
      .click();
    await expect(page.getByRole("dialog")).toContainText(d.profile);
    await page.getByRole("button", { name: "Close dialog" }).click();
  }
  for (let i = 0; i < clinic.reviews.length; i++) {
    await expect(page.locator("blockquote")).toHaveText(clinic.reviews[i]);
    await page.getByRole("button", { name: "Next review" }).click();
  }
  await page.getByRole("button", { name: "Previous review" }).click();
  await expect(page.locator("blockquote")).toHaveText(clinic.reviews.at(-1)!);
  for (const [q, a] of clinic.faq) {
    const b = page.getByRole("button", { name: q, exact: true });
    if ((await b.getAttribute("aria-expanded")) === "true") await b.click();
    await b.click();
    await expect(page.getByText(a, { exact: true })).toBeVisible();
  }
  for (const label of [
    "Get directions",
    "Instagram",
    "Facebook",
    "Privacy policy",
  ]) {
    await page.getByRole("button", { name: label, exact: true }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
  }
  await page.getByRole("button", { name: "Open patient assistant" }).click();
  for (const topic of [
    "Available treatments",
    "Opening hours",
    "First visit",
    "Insurance and payment",
    "Contact details",
    "Book a visit",
  ]) {
    await page.getByRole("button", { name: topic, exact: true }).click();
    await expect(page.locator(".answer strong")).toHaveText(topic);
  }
  await page.getByRole("button", { name: "Open booking form" }).click();
  await expect(page.getByRole("dialog")).toContainText(
    "Try the form with sample details",
  );
  await page.keyboard.press("Escape");
  expect(
    await page
      .locator('a[href^="#"]')
      .evaluateAll((links) =>
        links.every(
          (link) =>
            !!document.getElementById(link.getAttribute("href")!.slice(1)),
        ),
      ),
  ).toBe(true);
  for (const image of await page.locator("main img").all()) {
    await image.scrollIntoViewIfNeeded();
    await image.evaluate((img: HTMLImageElement) => img.decode());
  }
  expect(errors).toEqual([]);
});

test("service booking preserves treatment, validates inputs and confirms a simulated request", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: "Learn more about Cosmetic Dentistry" })
    .click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Book Your Visit" })
    .click();
  const form = page.getByRole("dialog");
  await expect(form.getByLabel("Preferred treatment")).toHaveValue(
    "Cosmetic Dentistry",
  );
  await form.getByRole("button", { name: "Request appointment" }).click();
  await expect(form.getByLabel("Full name")).toBeFocused();
  await form.getByLabel("Full name").fill("Alex Example");
  await form.getByLabel("Email address").fill("alex@example.com");
  await form.getByLabel("Phone number").fill("abc");
  const date = new Date();
  date.setDate(date.getDate() + 1);
  while (date.getDay() !== 6) date.setDate(date.getDate() + 1);
  await form.getByLabel("Preferred date").fill(localDate(date));
  await form.getByLabel("Preferred time").selectOption("10:00 am");
  await form.getByRole("button", { name: "Request appointment" }).click();
  await expect(form.getByRole("alert")).toContainText("phone number");
  await form.getByLabel("Phone number").fill("(202) 555-0199");
  await form.getByRole("button", { name: "Request appointment" }).click();
  await expect(form.getByRole("alert")).toContainText("opening hours");
  date.setDate(date.getDate() + 2);
  await form.getByLabel("Preferred date").fill(localDate(date));
  await form.getByRole("button", { name: "Request appointment" }).click();
  await expect(
    form.getByRole("button", { name: "Sending demo request" }),
  ).toBeDisabled();
  await expect(form.getByRole("status")).toContainText(
    "No appointment was booked",
  );
  await form.getByRole("button", { name: "Done" }).click();
  await expect(form).toHaveCount(0);
});
