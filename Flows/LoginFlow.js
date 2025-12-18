
import { ControlUtils } from "../Pages/ControlUtils";
import { LoginPage } from "../Pages/LoginPage";

export class LoginFlow extends LoginPage {
    static async AppLogin(username, password) {
        await ControlUtils.Fill(this.UserName(), username);
        await ControlUtils.Fill(this.Password(), password);
        await ControlUtils.Click(this.SignIn());
        await ControlUtils.Click(this.ColeridgeTile());
    }
}


