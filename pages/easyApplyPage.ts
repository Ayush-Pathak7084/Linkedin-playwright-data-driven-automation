import { Locator, Page, expect } from "@playwright/test";
import Base from "./base";

export default class EasyApplyPage extends Base {
    constructor(page: Page) {
        super(page);
        this.page = page;
    }

    selectors = {
        jobsIconField: "//span[contains(@title,'Jobs')]",
        titleSearchInputField: "//input[contains(@class, 'search-global-typeahead__input')]",
        stateSearchInputField: "//*[@class='jobs-search-box__input-icon']fb",
        searchWorkplaceTypeField: "//button[@id='searchFilter_workplaceType']",
        searchWorkplaceOptionField: "//label[@for='workplaceType-2']",
        showWorkplaceField: "(//button[@aria-live='polite' and contains(@class, 'artdeco-button--primary')])[5]",
        easyApplyField: "//button[@id='searchFilter_applyWithLinkedin']",
    };

    get jobsIconField(): Locator {
        return this.page.locator(this.selectors.jobsIconField);
    }

    get titleSearchInputField(): Locator {
        return this.page.locator(this.selectors.titleSearchInputField);
    }

    get stateSearchInputField(): Locator {
        return this.page.locator(this.selectors.stateSearchInputField);
    }

    get searchWorkplaceTypeField(): Locator {
        return this.page.locator(this.selectors.searchWorkplaceTypeField);
    }

    get searchWorkplaceOptionField(): Locator {
        return this.page.locator(this.selectors.searchWorkplaceOptionField);
    }

    get showWorkplaceField(): Locator {
        return this.page.locator(this.selectors.showWorkplaceField);
    }

    get easyApplyField(): Locator {
        return this.page.locator(this.selectors.easyApplyField);
    }

    /**
     * Search for jobs based on title and state, and apply filters.
     * @param title The job title to search for.
     * @param state The state or location to search within.
     * @param workplaceType Whether the workplace is remote, hybrid, etc.
     */
    async searchJobs(title: string, state: string, workplaceType: string = 'Remote'): Promise<void> {
        // Ensure the search fields are visible
        await expect(this.jobsIconField).toBeVisible({ timeout: 20000 });
        await this.jobsIconField.click();
        await expect(this.titleSearchInputField).toBeVisible({ timeout: 20000 });
        await expect(this.stateSearchInputField).toBeVisible({ timeout: 20000 });

        // Fill in the job title and state
        await this.stateSearchInputField.fill('');
        await this.stateSearchInputField.fill(state);
        await this.titleSearchInputField.fill(title);
        await this.titleSearchInputField.press("Enter");
        await this.page.waitForTimeout(2000);

        // Apply workplace filter if needed
        if (workplaceType) {
            await this.searchWorkplaceTypeField.click();
            await this.searchWorkplaceOptionField.click();
            await this.page.waitForTimeout(1000);
        }

        // Click the "Show Jobs" button
        await this.showWorkplaceField.click();
        await this.page.waitForTimeout(2000);
    }

    /**
     * Apply for jobs with Easy Apply.
     */
    async applyWithEasyApply(): Promise<void> {
        await expect(this.easyApplyField).toBeVisible();
        await this.easyApplyField.click();  // Click on Easy Apply button
        await this.page.waitForTimeout(2000); // Wait for the form to load
    }
}
