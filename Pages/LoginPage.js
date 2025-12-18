export class LoginPage {
    static emailInput_Identifier = "//span/input[@type='text']";
    static passwordInput_Identifier = "//input[@type='password']";
    static signInButton_Identifier = "//input[@type='submit']";
    static coleridgeTile_Identifier = "//a[@aria-label='launch app Coleridge']";
    static PR_Box_identifier = "//o-dropdown-menu[@class='app-switcher-menu square-cta hydrated']//button[@aria-label='open dropdown menu']";
    static PR_EndUserDashboard_identifier = "//menu-link/o-link[text()='My end user dashboard']";

    static UserName() {
        return global.page.locator(this.emailInput_Identifier);
    }

    static Password() {
        return global.page.locator(this.passwordInput_Identifier);
    }

    static SignIn() {
        return global.page.locator(this.signInButton_Identifier);
    }

    static ColeridgeTile() {
        return global.page.locator(this.coleridgeTile_Identifier);
    }
    static PR_Box() {
        return global.page.locator(this.PR_Box_identifier);
    }
    static PR_DashboardNavigation() {
        return global.page.locator(this.PR_EndUserDashboard_identifier);
    }
}

