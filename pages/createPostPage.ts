import { Locator, Page, expect } from "@playwright/test";
import Base from "./base";

export default class createPostPage extends Base {
    constructor(page: Page) {
        super(page);
        this.page = page;
    }

    selectors = {
        postInputField: "//span[@class='truncate block text-align-left']",
        fillPostInputField: "(//div[@aria-label='Text editor for creating content']//p)[1]",
        moreBtn: "//button[@aria-label='More']//span[@class='share-promoted-detour-button__icon-container']",
        addDocumentBtn: "//button[@aria-label='Add a document']//span[@class='share-promoted-detour-button__icon-container']",
        addImageBtn: "//button[@aria-label='Add a photo']//span[@class='share-promoted-detour-button__icon-container']",
        imageNextBtn: "//button[contains(@class, 'share-box-footer__primary-btn') and contains(@class, 'artdeco-button') and contains(@class, 'artdeco-button--primary')]",
        inputFileField: "//input[@id='ember1065-upload-element']",
        titleField: "//input[contains(@class, 'document-title-form__title-input') and @placeholder='Add a descriptive title to your document']",
        hashtagsField: "//input[@placeholder='Add hashtags']",
        doneButton: "//span[normalize-space()='Done']",
        postButton: "//span[normalize-space()='Post']",
        fileInput: "//input[@type='file']",
        uploadButton: "//label[@for='ember2648-upload-element']",
        afterUploadPostButton: "//span[@class='truncate block text-align-left']",
        dismissPost: ".artdeco-modal__dismiss",
        confirmDismissPost: ".artdeco-button--secondary.ember-view.artdeco-modal__confirm-dialog-btn",
        successfulPost: ".artdeco-toast-item__dismiss.artdeco-button.artdeco-button--circle.artdeco-button--muted.artdeco-button--1.artdeco-button--tertiary.ember-view", // Label that triggers file input
    };

    get postInputField(): Locator {
        return this.page.locator(this.selectors.postInputField);
    }

    get fillPostInputField(): Locator {
        return this.page.locator(this.selectors.fillPostInputField);
    }

    get moreBtn(): Locator {
        return this.page.locator(this.selectors.moreBtn);
    }

    get addDocumentBtn(): Locator {
        return this.page.locator(this.selectors.addDocumentBtn);
    }

    get addImageBtn(): Locator {
        return this.page.locator(this.selectors.addImageBtn);
    }

    get imageNextBtn(): Locator {
        return this.page.locator(this.selectors.imageNextBtn);
    }

    get inputFileField(): Locator {
        return this.page.locator(this.selectors.inputFileField);
    }

    get titleField(): Locator {
        return this.page.locator(this.selectors.titleField);
    }

    get hashtagsField(): Locator {
        return this.page.locator(this.selectors.hashtagsField);
    }

    get doneButton(): Locator {
        return this.page.locator(this.selectors.doneButton);
    }

    get postButton(): Locator {
        return this.page.locator(this.selectors.postButton);
    }

    get fileInput(): Locator {
        return this.page.locator(this.selectors.fileInput);
    }

    get uploadButton(): Locator {
        return this.page.locator(this.selectors.uploadButton);
    }

    get dismissPostBtn(): Locator {
        return this.page.locator(this.selectors.dismissPost);
    }

    get confirmDismissPostBtn(): Locator {
        return this.page.locator(this.selectors.confirmDismissPost);
    }

    get successfulPost(): Locator {
        return this.page.locator(this.selectors.successfulPost);
    }

    async createPost(
        title: string,
        text: string,
        hashtags: string,
        resumePath: string,
        imagePath: string

    ): Promise<void> {
        await expect(this.postInputField).toBeVisible({ timeout: 120000 });
        await this.postInputField.click();

        // await expect(this.moreBtn).toBeVisible();
        // await this.moreBtn.click();

        // Below code is for Resume

        // await expect(this.addDocumentBtn).toBeVisible();
        // await this.addDocumentBtn.click();

        await expect(this.addImageBtn).toBeVisible();
        await this.addImageBtn.click();

        await expect(this.fileInput).toBeVisible();
        await this.fileInput.setInputFiles(imagePath);

        await expect(this.imageNextBtn).toBeVisible({ timeout: 120000 });
        await this.imageNextBtn.click()

        await this.page.waitForTimeout(2000);
        // Below code is for Resume

        // await expect(this.titleField).toBeVisible();
        // await this.titleField.fill(`${title}\n${text}`);

        // await this.page.waitForTimeout(2000);
        // await expect(this.doneButton).toBeVisible();
        // await this.doneButton.click();

        await expect(this.fillPostInputField).toBeVisible();
        await this.fillPostInputField.fill(`${hashtags}`);
        await this.page.waitForTimeout(2000);

        // Below Code is For Testing

        await expect(this.dismissPostBtn).toBeVisible();
        await this.dismissPostBtn.click();

        await expect(this.confirmDismissPostBtn).toBeVisible();
        await this.confirmDismissPostBtn.click();

        // await expect(this.postButton).toBeVisible({ timeout: 120000 });
        // await this.postButton.click();

        console.log("Post created successfully.");
        await this.page.waitForTimeout(2000);


    }
}




