import { HomePage } from "../Pages/HomePage";
import { ControlUtils } from "../Pages/ControlUtils";

const { AppFlow } = require("../Flows/AppFlow");
const { LoginFlow } = require("../Flows/LoginFlow");
const { BrowserManager } = require("../Pages/BrowserManager");
const { Consts } = require("../Pages/Consts");

export class BaseTest {
    static async Initialization(username, password) {
        await BrowserManager.BrowserInitialization();
        await AppFlow.PageNavigation(process.env.BASE_URL);
        await LoginFlow.AppLogin(username, password);
        await BrowserManager.Pause();
        await BrowserManager.SetMainPage();
        await ControlUtils.Click(HomePage.NavMenuButton());
    }
}