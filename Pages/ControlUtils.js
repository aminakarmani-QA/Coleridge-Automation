import { expect, test } from '@playwright/test';

export class ControlUtils {

    async TextVisible(text) {
        await global.page.waitForTimeout(5000)
        return await text.isVisible();
    }

    static async Click(element) {
        await element.click();
        await global.page.waitForTimeout(5000)
    }

    static async Fill(element, text) {
        await element.fill(text);
        await global.page.waitForTimeout(5000)
    }
    static async Clear(element) {
        await element.clear();
        await global.page.waitForTimeout(1000);
    }
    static generateRandomString(length) {
        return [...Array(length)]
            .map(() => Math.random().toString(36)[2]) // Truly random alphanumeric
            .join('');
    }

    static generateEmail() {
        return `${ControlUtils.generateRandomString(8)}${Date.now()}@cinnova.com`;
    }


    static generateWorkspaceName() {
        const prefix = "Workspace_"; // 10 characters
        const timestamp = Date.now().toString(36).padStart(8, '0'); // Ensures it's always 8 characters
        const separator = "_"; // 1 character
        const remainingLength = 50 - (prefix.length + timestamp.length + separator.length); 
        const randomString = ControlUtils.generateRandomString(remainingLength);
        const workspaceName = `${prefix}${timestamp}${separator}${randomString}`;
        //console.log(`Generated Workspace Name (${workspaceName.length} chars):`, workspaceName);
        //ControlUtils.generateWorkspaceName = workspaceName;
        return workspaceName;

    }

    static getDescription() {
        return "My test project description";
    }

    static getWorkspaceName() {
        return ControlUtils.generateWorkspaceName();
    }

    static getStewardFirstName() {
        return ControlUtils.generateUniqueName();
    }

    static getStewardLastName() {
        return ControlUtils.generateUniqueName();
    }

    static getStewardEmail() {
        return ControlUtils.generateEmail();
    }

    static getAdditionalUserFirstName() {
        return "automation" + ControlUtils.generateRandomString(5) + Date.now();
    }

    static getAdditionalUserLastName() {
        return "user" + ControlUtils.generateRandomString(5);
    }

    static getAdditionalUserEmail() {
        return ControlUtils.generateEmail();
    }
}
