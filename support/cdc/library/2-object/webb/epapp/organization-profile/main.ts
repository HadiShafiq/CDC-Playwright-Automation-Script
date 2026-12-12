import { Page } from "@playwright/test";
import { FORM_PREFIX, LABELS } from "./data";
import { Language } from "../../../shared/data";

export class OrganisationProfilePage {
    private page: Page;
    private labels: typeof LABELS["en"];

    constructor(page: Page, language: Language) {
        this.page = page;
        this.labels = LABELS[language];
    }

    // --- NAVIGATION MENU ---

    get organisationAndUserMenu() {
        return this.page.getByRole("link", { name: this.labels.ORGANISATION_AND_USER, exact: true });
    }

    get organisationProfileMenu() {
        return this.page.getByRole("link", { name: this.labels.ORGANISATION_PROFILE });
    }

    // --- BUTTONS ---

    get createBtn() {
        return this.page.getByRole("button", { name: this.labels.CREATE });
    }

    get saveBtn() {
        return this.page.getByRole("button", { name: this.labels.SAVE });
    }

    get okBtn() {
        return this.page.getByRole("button", { name: this.labels.OK });
    }

    get viewMapBtn() {
        return this.page.getByRole("button", { name: this.labels.VIEW_MAP });
    }

    get closeMapBtn() {
        // Close button in map dialog (4th button on page)
        return this.page.getByRole("button").nth(3);
    }

    get yesBtn() {
        return this.page.getByRole("button", { name: this.labels.YES });
    }

    // --- STEP 1: SELECT ORG TYPE CATEGORY ---

    // Organisation type category cells (Government, Statutory Body, Others)
    orgTypeCategoryCell(name: string) {
        return this.page.getByRole("cell", { name });
    }

    // --- ORG TYPE DROPDOWN (shown after category selection) ---

    get orgTypeDropdown() {
        return "newOrgTypeOtherList"; // suffix used in pfSelectOneMenu
    }

    // --- ORGANISATION DETAILS ---

    get orgName() {
        return this.page.locator(`[id="${FORM_PREFIX}orgName"]`);
    }

    // --- ADDRESS TAB ---

    get orgState() {
        return "addressTabs:orgState"; // suffix used in pfSelectOneMenu
    }

    get orgDivision() {
        return "addressTabs:orgDivision"; // suffix used in pfSelectOneMenu
    }

    get orgDistrict() {
        return "addressTabs:orgDistrict"; // suffix used in pfSelectOneMenu
    }

    get orgCity() {
        return "addressTabs:orgCity"; // suffix used in pfSelectOneMenu
    }

    get orgPostcode() {
        return this.page.locator(`[id="${FORM_PREFIX}addressTabs:postCode"]`);
    }

    get orgAddress1() {
        return this.page.locator(`[id="${FORM_PREFIX}addressTabs:address1"]`);
    }

    get orgAddress2() {
        return this.page.locator(`[id="${FORM_PREFIX}addressTabs:address2"]`);
    }

    get orgAddress3() {
        return this.page.locator(`[id="${FORM_PREFIX}addressTabs:address3"]`);
    }

    // --- PHONE ---

    get telAreaCode() {
        return this.page.locator(`[id="${FORM_PREFIX}addressTabs:telNo:areaCodeCompId"]`);
    }

    get telNumber() {
        return this.page.locator(`[id="${FORM_PREFIX}addressTabs:telNo:phoneNoCompId"]`);
    }

    // --- CONTACT PERSON TAB ---

    get contactPersonTab() {
        return this.page.getByRole("link", { name: this.labels.CONTACT_PERSON });
    }

    get contactName() {
        return this.page.locator(`[id="${FORM_PREFIX}addressTabs:contactName"]`);
    }

    get contactEmail() {
        return this.page.locator(`[id="${FORM_PREFIX}addressTabs:contactEmail"]`);
    }

    get contactPhoneAreaCode() {
        return this.page.locator(`[id="${FORM_PREFIX}addressTabs:contactPhone:areaCodeCompId"]`);
    }

    get contactPhoneNumber() {
        return this.page.locator(`[id="${FORM_PREFIX}addressTabs:contactPhone:phoneNoCompId"]`);
    }

    get contactMobileAreaCode() {
        return this.page.locator(`[id="${FORM_PREFIX}addressTabs:contactMobile:areaCodeCompId"]`);
    }

    get contactMobileNumber() {
        return this.page.locator(`[id="${FORM_PREFIX}addressTabs:contactMobile:phoneNoCompId"]`);
    }

    // --- CONFIRM SAVE DIALOG ---

    get confirmSaveCell() {
        return this.page.getByRole("cell", { name: this.labels.CONFIRM_SAVE });
    }
}
