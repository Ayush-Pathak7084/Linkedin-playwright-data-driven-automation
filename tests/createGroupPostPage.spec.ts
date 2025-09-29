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

test("Create Group-Specific Posts", async () => {
    await page.goto(data.signInData.feedUrl!);
    await page.waitForTimeout(2000);
    console.log("Navigated to LinkedIn feed.");

    const excelFilePath = path.join(__dirname, "..", "support", "USStaffing.xlsx");
    console.log(`Excel file path: ${excelFilePath}`);

    const groups: GroupData[] = ExcelUtils.getGroupData(excelFilePath);
    const candidates: CandidateData[] = ExcelUtils.getCandidateData(excelFilePath);

    for (const group of groups) {
        console.log(`Processing group: ${group.GroupNames}`);

        try {
            await App.CreateGroupPostPage.searchAndViewGroup(group.GroupNames);
            console.log(`Successfully navigated to group: ${group.GroupNames}`);

            // Filter candidates for this group and create posts
            for (const candidate of candidates) {
                const { CandidateName, Title, Text, HashtagsWithWritings, ResumeLocation, ImageLocation } = candidate;

                console.log(`Creating post for candidate: ${CandidateName} in group: ${group.GroupNames}`);

                try {
                    // Create a post for the candidate
                    await App.CreateGroupPostPage.createPost(Title, Text, HashtagsWithWritings, ResumeLocation, ImageLocation);
                    console.log(`Successfully created post for: ${CandidateName} in group: ${group.GroupNames}`);
                    await page.waitForTimeout(120000);
                } catch (postError) {
                    console.error(`Failed to create post for: ${CandidateName} in group: ${group.GroupNames}`, postError);
                }
            }
        } catch (groupError) {
            console.error(`Failed to process group: ${group.GroupNames}`, groupError);
        }
        await App.CreateGroupPostPage.backToHome();
    }
});
