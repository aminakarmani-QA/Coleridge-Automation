import { ControlUtils } from "./ControlUtils";
export class Consts{
    static Description = "My test project description"
    static AgencyProjectId = "Automation id"
    static StewardFirstName = "Coleridge";
    static StewardLastName = "Automation";
    static StewardEmail = "colautomation@cinnova.com";
    static Dataset1= "USDA IRI Data years 2019 and 2022";
    static Dataset2= "USDA APHIS ppq Data";
    static PR_ReasonForRequest = "My test project description";
    static requester = {
        username: process.env.REQUESTER_USERNAME,
        password: process.env.REQUESTER_PASSWORD
    };

    static admin = {
        username: process.env.ADMIN_USERNAME,
        password: process.env.ADMIN_PASSWORD
    };
}