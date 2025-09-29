import { Browser, BrowserContext, chromium, expect, Page, test } from "@playwright/test";
import Application from "../pages/application";
import { data } from "../support/data";
import fs from "fs";
import { ExcelUtils, CandidateData } from "../support/utilities";
import path from "path";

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
        await page.goto("data.signInData.devUrl!");
        console.log("No existing auth.json found. Logging in to create a new session.");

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

test("Create the Personal Post ", async () => {
    await page.goto(data.signInData.feedUrl!);
    console.log("Navigated to LinkedIn feed.");

    const excelFilePath = path.join(__dirname, '..', 'support', 'USStaffing.xlsx');
    console.log(excelFilePath);

    const candidates: CandidateData[] = ExcelUtils.getCandidateData(excelFilePath);

    for (const candidate of candidates) {
        const { CandidateName, Title, Text, HashtagsWithWritings, ResumeLocation, ImageLocation } = candidate;

        console.log(`Starting post creation for: ${CandidateName}`);

        try {
            await App.CreatePostPage.createPost(Title, Text, HashtagsWithWritings, ResumeLocation, ImageLocation);
            console.log(`Successfully created post for: ${CandidateName}`);
            await page.waitForTimeout(120000);
        } catch (error) {
            console.error(`Failed to create post for: ${CandidateName}`, error);
        }
    }
});
