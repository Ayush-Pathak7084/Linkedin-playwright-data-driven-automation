import { Browser, BrowserContext, chromium, expect, Page, test } from "@playwright/test";
import Application from "../pages/application";
import { data } from "../support/data";
import fs from "fs";
import { ExcelUtils, CandidateData, GroupData } from "../support/utilities";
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

test("Search and Apply for Jobs with Easy Apply from Excel Data", async () => {
    await page.goto(data.signInData.feedUrl!);
    console.log("Navigated to LinkedIn jobs page.");

    const excelFilePath = path.join(__dirname, "..", "support", "USStaffing.xlsx");

    const filterData = await ExcelUtils.getFilterData(excelFilePath);
    console.log(`Extracted filter data: ${JSON.stringify(filterData)}`);

    for (const profile of filterData) {
        const jobTitle = profile.jobTitle; 
        const location = profile.State; 

        console.log(`Starting search for ${jobTitle} in ${location}...`);

        await App.EasyApplyPage.searchJobs(jobTitle, location, "Remote");
        console.log(`Searched for ${jobTitle} in ${location}.`);

        await App.EasyApplyPage.applyWithEasyApply();
        console.log(`Applied for ${jobTitle} in ${location}.`);

        await page.waitForTimeout(3000); 
    }
});
