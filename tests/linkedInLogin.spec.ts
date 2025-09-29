import {
  Browser,
  BrowserContext,
  chromium,
  expect,
  Page,
  test,
} from "@playwright/test";
import Application from "../pages/application";
import { data } from "../support/data";
import fs from "fs";

let browser: Browser;
let context: BrowserContext;
let page: Page;
let App: Application;

test.beforeAll(async () => {
  browser = await chromium.launch({ headless: false });
});

test.beforeEach(async () => {
  const storageStatePath = "auth.json";
  if (fs.existsSync(storageStatePath)) {
    context = await browser.newContext({ storageState: storageStatePath });
    console.log("Using existing auth.json for session.");
  } else {
    context = await browser.newContext();
    page = await context.newPage();
    App = new Application(page);

    console.log(
      "No existing auth.json found. Logging in to create a new session."
    );

    const email = data.signInData.username!;
    const password = data.signInData.password!;
    await App.LinkedInLoginPage.logIn(email, password);
    await context.storageState({ path: storageStatePath });
    console.log("New session created and saved to auth.json.");
  }

  page = await context.newPage();
  App = new Application(page);
});

test.afterEach(async () => {
  await page.close();
  await context.close();
});

test.afterAll(async () => {
  await browser.close();
});

test("Login LinkedIn and save cookies if not available", async () => {
  await page.goto(data.signInData.feedUrl!);
  console.log("Navigated to LinkedIn feed.");
});
