import { expect, Page } from "@playwright/test";
import { OrganisationProfilePage } from "./main";
import { URLS } from "./data";
import { pfSelectOneMenu } from "../../../../../utils/primeface-dropdown";
import { Language } from "../../../shared/data";

export class OrganisationProfileAction {
    private page: Page;
    private language: Language;
    public orgPage: OrganisationProfilePage;

    constructor(page: Page, language: Language) {
        this.page = page;
        this.language = language;
        this.orgPage = new OrganisationProfilePage(page, language);
    }

    // --- NAVIGATION ---

    async goToOrganisationProfile(): Promise<void> {
        await expect(this.orgPage.organisationAndUserMenu).toBeVisible();
        await this.orgPage.organisationAndUserMenu.click();
        await expect(this.orgPage.organisationProfileMenu).toBeVisible();
        await this.orgPage.organisationProfileMenu.click();
        await this.page.waitForLoadState("networkidle");
    }

    async clickCreate(): Promise<void> {
        await expect(this.orgPage.createBtn).toBeVisible();
        await this.orgPage.createBtn.click();
        await this.page.waitForTimeout(3000);
        await this.page.waitForLoadState("networkidle");
    }

    // --- STEP 1: SELECT ORG TYPE CATEGORY ---

    async selectOrgTypeCategory(category: { en: string; my: string }): Promise<void> {
        const text = category[this.language];
    
        // Locate the <label> with exact text
        const label = this.page.locator('label', { hasText: text });
    
        await expect(label).toBeVisible({ timeout: 10000 });
        await label.click(); // Click the label to select the radio button
    }

    // --- STEP 2: SELECT ORG TYPE FROM DROPDOWN ---

    async selectOrgType(orgType: { en: string; my: string }): Promise<void> {
        const text = orgType[this.language];
    
        await expect(
            this.page.locator(`div[id$="newOrgTypeOtherList"]`)
        ).toBeVisible({ timeout: 10000 });
    
        await pfSelectOneMenu(this.page, this.orgPage.orgTypeDropdown, text);
    }

    // --- ORGANISATION DETAILS ---

    async fillOrgName(name: string): Promise<void> {
        await this.page.waitForTimeout(1000);
        await expect(this.orgPage.orgName).toBeVisible();
        await this.orgPage.orgName.fill(name);
    }

    // --- ADDRESS ---

    async selectOrgState(state: string): Promise<void> {
        await this.page.waitForTimeout(1000);
        await pfSelectOneMenu(this.page, this.orgPage.orgState, state);
        await this.page.waitForLoadState("networkidle");
    }

    async selectOrgDivision(division: string): Promise<void> {
        await this.page.waitForFunction(() => {
            const items = document.querySelectorAll('[id$="addressTabs:orgDivision_panel"] li.ui-selectonemenu-item:not([data-label=""])');
            return items.length > 1;
        }, { timeout: 15000 });
        await pfSelectOneMenu(this.page, this.orgPage.orgDivision, division);
    }

    async selectOrgDistrict(district: string): Promise<void> {
        await this.page.waitForTimeout(1000);
        await this.page.waitForFunction(() => {
            const items = document.querySelectorAll('[id$="addressTabs:orgDistrict_panel"] li.ui-selectonemenu-item:not([data-label=""])');
            return items.length > 1;
        }, { timeout: 15000 });
        await pfSelectOneMenu(this.page, this.orgPage.orgDistrict, district);
    }

    async selectOrgCity(city: string): Promise<void> {
        await this.page.waitForTimeout(1000);
        await this.page.waitForFunction(() => {
            const items = document.querySelectorAll('[id$="addressTabs:orgCity_panel"] li.ui-selectonemenu-item:not([data-label=""])');
            return items.length > 1;
        }, { timeout: 15000 });
        await pfSelectOneMenu(this.page, this.orgPage.orgCity, city);
    }

    async fillOrgPostcode(postcode: string): Promise<void> {
        await this.page.waitForTimeout(1000);
        await expect(this.orgPage.orgPostcode).toBeVisible();
        await this.orgPage.orgPostcode.fill(postcode);
    }

    async fillOrgAddress(line1: string, line2?: string, line3?: string): Promise<void> {
        await this.page.waitForTimeout(1000);
        await expect(this.orgPage.orgAddress1).toBeVisible();
        await this.orgPage.orgAddress1.fill(line1);
        if (line2) await this.orgPage.orgAddress2.fill(line2);
        if (line3) await this.orgPage.orgAddress3.fill(line3);
    }

    // --- MAP ---

    async clickViewMap() {
        await this.page.waitForTimeout(1000);
        await expect(this.orgPage.viewMapBtn).toBeVisible();
        await this.orgPage.viewMapBtn.click();
    }

    async closeMapDialog() {
        await this.page.waitForTimeout(1000);
        const mapDialog = this.page.locator('[id$="gmapDialogId"]');
        await expect(mapDialog).toBeVisible({ timeout: 10000 });
        const closeBtn = mapDialog.locator('a.ui-dialog-titlebar-close');
        await expect(closeBtn).toBeVisible({ timeout: 5000 });
        await closeBtn.click();
        await expect(mapDialog).toBeHidden({ timeout: 5000 });
    }

    // --- PHONE ---

    async fillTelNo(area: string, number: string): Promise<void> {
        await expect(this.orgPage.telAreaCode).toBeVisible();
        await this.orgPage.telAreaCode.fill(area);
        await this.orgPage.telNumber.fill(number);
    }

    // --- CONTACT PERSON TAB ---

    async goToContactPersonTab(): Promise<void> {
        await this.page.waitForTimeout(1000);
        await expect(this.orgPage.contactPersonTab).toBeVisible();
        await this.orgPage.contactPersonTab.click();
        await this.page.waitForLoadState("networkidle");
        await expect(this.orgPage.contactName).toBeVisible({ timeout: 10000 });
    }

    async fillContactName(name: string): Promise<void> {
        await expect(this.orgPage.contactName).toBeVisible();
        await this.orgPage.contactName.fill(name);
    }

    async fillContactEmail(email: string): Promise<void> {
        await expect(this.orgPage.contactEmail).toBeVisible();
        await this.orgPage.contactEmail.fill(email);
    }

    async fillContactPhone(area: string, number: string): Promise<void> {
        await expect(this.orgPage.contactPhoneAreaCode).toBeVisible();
        await this.orgPage.contactPhoneAreaCode.fill(area);
        await this.orgPage.contactPhoneNumber.fill(number);
    }

    async fillContactMobile(area: string, number: string): Promise<void> {
        await expect(this.orgPage.contactMobileAreaCode).toBeVisible();
        await this.orgPage.contactMobileAreaCode.fill(area);
        await this.orgPage.contactMobileNumber.fill(number);
    }

    async clickOk(): Promise<void> {
        await expect(this.orgPage.okBtn).toBeVisible();
        await this.orgPage.okBtn.click();
        await this.page.waitForLoadState("networkidle");
    }

    // --- SAVE ---

    async clickSave(): Promise<void> {
        await expect(this.orgPage.saveBtn).toBeVisible();
        await this.orgPage.saveBtn.click();
        await this.page.waitForLoadState("networkidle");
    }

    async clickYes(): Promise<void> {
        await expect(this.orgPage.yesBtn).toBeVisible();
        await this.orgPage.yesBtn.click();
        await this.page.waitForLoadState("networkidle");
    }

    /**
     * Saves the organisation and returns the org name that was used.
     * The returned orgName can be used in subsequent steps (e.g. task list lookup).
     */
    async saveAndGetOrgName(orgName: string): Promise<string> {
        await this.clickSave();
        await this.clickYes();
        return orgName;
    }

    // --- TASK LIST ---

    async clickOrgByName(orgName: string): Promise<void> {
        const row = this.page.locator('tr', { hasText: orgName });
        await expect(row).toBeVisible({ timeout: 15000 });
        await row.click();
        await this.page.waitForLoadState("networkidle");
    }
}