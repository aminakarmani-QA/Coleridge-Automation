import * as allure from "allure-js-commons";
import { ControlUtils } from "../Pages/ControlUtils";
import { ProjectRequestsPage } from "../Pages/ProjectRequestPage";
import { Consts } from "../Pages/Consts";

export class AppFlow {
  static async PageNavigation(url) {
    await global.page.goto(url);
  }
  static async TakeScreenShot(description) {
    const screenshot = await global.page.screenshot({ fullPage: true }); // Capture the screenshot
    allure.attachment(description, screenshot, "image/png"); // Attach to Allure with the provided description
  }
  static PR_SideNavigation() {
    return ControlUtils.Click(ProjectRequestsPage.PR_SidePanel());
  }
  // Helper function for Test Case 2
  static async PR_CreateNewRequestBtn() {
    await ControlUtils.Click(ProjectRequestsPage.PR_SidePanel());
    await ControlUtils.Click(ProjectRequestsPage.CreatePR_Button());
  }
  // Helper function for Test Case 3
  static async PR_AcknowledgementStep() {
    await ControlUtils.Click(ProjectRequestsPage.PR_NavigateToNextPage());
    await ControlUtils.Click(ProjectRequestsPage.PR_Checkbox());
    await ControlUtils.Click(ProjectRequestsPage.PR_DetailsTab());
  }
  // Helper function for Test Case 4
  static async PR_ProjectDetailsStep(workspaceName) {
    await ControlUtils.Click(ProjectRequestsPage.PR_NavigateToNextPage());
    await ControlUtils.Fill(ProjectRequestsPage.PR_AgencyProjectInput(), Consts.AgencyProjectId);
    await ControlUtils.Fill(ProjectRequestsPage.PR_WorkspaceNameInput(), workspaceName);
    await ControlUtils.Click(ProjectRequestsPage.PR_NavigateToNextPage());
    await ControlUtils.Click(ProjectRequestsPage.PR_BackBtn());
    await ControlUtils.Clear(ProjectRequestsPage.PR_AgencyProjectInput());
    await ControlUtils.Fill(ProjectRequestsPage.PR_AgencyProjectInput(), Consts.AgencyProjectId);
    await ControlUtils.Clear(ProjectRequestsPage.PR_WorkspaceNameInput());
    await ControlUtils.Fill(ProjectRequestsPage.PR_WorkspaceNameInput(), workspaceName);
    await ControlUtils.Fill(ProjectRequestsPage.PR_AddDescription(), Consts.Description);
    await ControlUtils.Click(ProjectRequestsPage.PR_NavigateToNextPage());
    await ControlUtils.Click(ProjectRequestsPage.PR_BackBtn());
    await ControlUtils.Click(ProjectRequestsPage.PR_NavigateToNextPage());
  }
  // Helper function for Test Case 5
  static async PR_AgencyLiaisonStep() {
    await ControlUtils.Click(ProjectRequestsPage.PR_NavigateToNextPage());
    await ControlUtils.Fill(ProjectRequestsPage.PR_AFirstNameField(), Consts.StewardFirstName);
    await ControlUtils.Fill(ProjectRequestsPage.PR_ALastNameField(), Consts.StewardLastName);
    await ControlUtils.Fill(ProjectRequestsPage.PR_AEmailField(), Consts.StewardEmail);
    await ControlUtils.Click(ProjectRequestsPage.PR_NavigateToNextPage());
    await ControlUtils.Click(ProjectRequestsPage.PR_BackBtn());
    await ControlUtils.Click(ProjectRequestsPage.PR_NavigateToNextPage());
  }
  static async PR_AdditionalUsersStep() {
    await ControlUtils.Click(ProjectRequestsPage.PR_NextBtn());
    await ControlUtils.Click(ProjectRequestsPage.PR_BackBtn());
    await ControlUtils.Click(ProjectRequestsPage.PR_AdditionalUsersBtn());
    await ControlUtils.Click(ProjectRequestsPage.PR_RequestUserBtn());
    await ControlUtils.Fill(ProjectRequestsPage.PR_AdditionalUserFirstName(), ControlUtils.getAdditionalUserFirstName());
    await ControlUtils.Fill(ProjectRequestsPage.PR_AdditionalUserLastName(), ControlUtils.getAdditionalUserLastName());
    await ControlUtils.Fill(ProjectRequestsPage.PR_AdditionalUserEmail(), ControlUtils.getAdditionalUserEmail());
    await ControlUtils.Click(ProjectRequestsPage.PR_IsSelfPayCheckbox());
    await ControlUtils.Click(ProjectRequestsPage.PR_IsLeadCheckbox());
    await ControlUtils.Click(ProjectRequestsPage.PR_IsAdminCheckbox());
    await ControlUtils.Click(ProjectRequestsPage.PR_RequestUserBtn());
    await ControlUtils.Click(ProjectRequestsPage.PR_NextBtn());
  }
  // Helper function for Test Case 7
  static async PR_RequestDatasetStep() {
    await ControlUtils.Click(ProjectRequestsPage.PR_BackBtn());
    await ControlUtils.Click(ProjectRequestsPage.PR_NextBtn());
    await ControlUtils.Click(ProjectRequestsPage.PR_Dataset(Consts.Dataset1));
    await ControlUtils.Click(ProjectRequestsPage.PR_RequestDatasetBtn());
    await ControlUtils.Fill(ProjectRequestsPage.PR_RequestDatasetReason(), Consts.PR_ReasonForRequest);
    await ControlUtils.Click(ProjectRequestsPage.PR_RequestBtn());

    await ControlUtils.Click(ProjectRequestsPage.PR_Dataset(Consts.Dataset2));
    await ControlUtils.Click(ProjectRequestsPage.PR_RequestDatasetBtn());
    await ControlUtils.Fill(ProjectRequestsPage.PR_RequestDatasetReason(), Consts.PR_ReasonForRequest);
    await ControlUtils.Click(ProjectRequestsPage.PR_RequestBtn());

    await ControlUtils.Click(ProjectRequestsPage.PR_NextBtn());
  }
  // Helper function for Test Case 8
  static async SubmitProjectRequest() {
    await ControlUtils.Click(ProjectRequestsPage.PR_SubmitBtn());
    await ControlUtils.Click(ProjectRequestsPage.PR_WorkspaceAccessEndDate());
    await ControlUtils.Click(ProjectRequestsPage.PR_ChooseEndDate());
    await ControlUtils.Click(ProjectRequestsPage.PR_SelectProfile());
    await ControlUtils.Click(ProjectRequestsPage.PR_PowerStream());
    await ControlUtils.Click(ProjectRequestsPage.PR_SubmitBtn());
  }
  static async searchProjectRequest(workspaceName) {
    await ControlUtils.Click(ProjectRequestsPage.PR_SidePanel());
    await ControlUtils.Fill(ProjectRequestsPage.PR_SearchField(), workspaceName);

    await ControlUtils.Click(ProjectRequestsPage.PR_ViewDetailsBtn());
    await ControlUtils.Click(ProjectRequestsPage.PR_ProjectRequestDetails());
  }
}