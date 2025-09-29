import { Page } from '@playwright/test';
import { data } from '../support/data';
import linkedInLoginPage from './linkedInLoginPage';
import createPostPage from './createPostPage';
import createGroupPostPage from './createGroupPostPage';
import easyApplyPage from './easyApplyPage';


export default class Application {
    protected page: Page;
    LinkedInLoginPage: linkedInLoginPage;
    CreatePostPage: createPostPage;
    CreateGroupPostPage: createGroupPostPage;
    EasyApplyPage: easyApplyPage;
    

    constructor(page: Page) {
        this.page = page;
        this.LinkedInLoginPage = new linkedInLoginPage(page);
        this.CreatePostPage = new createPostPage(page);
        this.CreateGroupPostPage = new createGroupPostPage(page);
        this.EasyApplyPage = new easyApplyPage(page);
        

    }
}
