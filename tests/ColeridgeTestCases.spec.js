import { test, beforeAll, expect } from "@playwright/test";
import { BaseTest } from "../Pages/BaseTest";
import { Consts } from "../Pages/Consts";
import { ControlUtils } from "../Pages/ControlUtils";
import { ProjectRequestsPage } from "../Pages/ProjectRequestPage";
import { Strings } from "../Pages/Strings";
import * as allure from 'allure-js-commons';
import { SoftAssert } from '../Pages/SoftAssert';
import { AppFlow } from "../Flows/AppFlow";

beforeAll(async () => {
  await BaseTest.Initialization(Consts.requester.username, Consts.requester.password);
})

test("TC_COL_01: Verify Project Requests Tab listing for Project Requester", async () => {
  await allure.step(Strings.TC_COL_01_SC_1, async () => {
    await allure.step('Project Requests tab is visible in side navigation', async () => {
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_SidePanel()).toBeVisible(),
        Strings.PR_ProjectRequeststabVisible
      );
    });
    await allure.step('After clicking, Project Requests tab listing is displayed', async () => {
      await ControlUtils.Click(ProjectRequestsPage.PR_SidePanel());
      await SoftAssert(
        await expect.soft(ProjectRequestsPage. PR_Listing()).toBeVisible(),
        Strings.PR_ListingDisplayed 
      );
    });
  });
});

test("TC_COL_02: Verify Create New Project Requests button is functional", async () => {
  await allure.step(Strings.TC_COL_02_SC_1, async () => {
    await allure.step('Create New Project Request button is visible', async () => {
      await AppFlow.PR_SideNavigation();
      await ControlUtils.Click(ProjectRequestsPage.PR_SidePanel());
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.CreatePR_Button()).toBeVisible(),
        Strings.PR_CreatePRButtonVisible
      );
    });
    await allure.step('After clicking, Create Project Request page is opened', async () => {
      await ControlUtils.Click(ProjectRequestsPage.CreatePR_Button());
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_Title()).toBeVisible(),
        Strings.PR_DetailsVisible
      );
    });
  });
});

test("TC_COL_03: Verify Project Request - Acknowledge Step", async () => {
  await allure.step(Strings.TC_COL_03_SC_1, async () => {
    await AppFlow.PR_SideNavigation();
    await AppFlow.PR_CreateNewRequestBtn();
    await allure.step('After redirecting to the acknowledgment step, validate that checkbox is unchecked', async () => {
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_CheckboxUnchecked()).not.toBeChecked(),
        Strings.PR_CheckboxUnchecked
      );
    });
    await allure.step('Next Button is Visible and enabled', async () => {
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_CheckNextBtnVisibility()).toBeVisible(),
        Strings.PR_NextButtonVisible
      );
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_CheckNextBtnVisibility()).toBeEnabled(),
        Strings.PR_NextButtonEnabled
      );
    });
    await allure.step('After clicking the Next button, the following validation is displayed: You must acknowledge the terms to proceed', async () => {
      await ControlUtils.Click(ProjectRequestsPage.PR_NavigateToNextPage());
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_ErrorMessage()).toBeVisible(),
        Strings.PR_ErrorMessageVisible
      );
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_ErrorMessage()).toHaveText('You must acknowledge the terms to proceed.'),
        Strings.PR_TermsValidationVisible
      );
    });
  });
  await allure.step(Strings.TC_COL_03_SC_2, async () => {
    await allure.step('Mark the checkbox checked', async () => {
      await ControlUtils.Click(ProjectRequestsPage.PR_Checkbox());
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_Checkbox()).toBeChecked(),
        Strings.PR_CheckboxChecked
      );
    });
    await allure.step('After clicking the Next button, the Project Requestor navigates to the Project Detail tab', async () => {
      await ControlUtils.Click(ProjectRequestsPage.PR_DetailsTab());
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_Title()).toBeVisible(),
        Strings.PR_DetailTabVisible
      );
    });
  });
});

test("TC_COL_04: Verify Project Details Step while project request creation ", async () => {
  let workspaceName = ControlUtils.generateWorkspaceName();
  await allure.step(Strings.TC_COL_04_SC_1, async () => {
    await allure.step('Navigate to the Project Request Detail tab and leave the mandatory fields empty.', async () => {
        await AppFlow.PR_SideNavigation();
        await AppFlow.PR_CreateNewRequestBtn();
        await AppFlow.PR_AcknowledgementStep();
      await SoftAssert
      (expect.soft(ProjectRequestsPage.PR_AgencyProjectInput()).toBeEmpty(), 
      Strings.PR_AgencyProjectInputEmpty);
      await SoftAssert
      (expect.soft(ProjectRequestsPage.PR_WorkspaceNameInput()).toBeEmpty(), 
      Strings.PR_WorkspaceNameInputEmpty);
    });

    await allure.step('Next button is visible and enabled.', async () => {
      await SoftAssert(
        expect.soft(ProjectRequestsPage.PR_CheckNextBtnVisibility()).toBeVisible(), 
      Strings.PR_NextButtonVisible);
      await SoftAssert(
        expect.soft(ProjectRequestsPage.PR_CheckNextBtnVisibility()).toBeEnabled(), 
        Strings.PR_NextButtonEnabled);
    });

    await allure.step('Enter valid data in the optional field Project Description and click the Next button.', async () => {
      await ControlUtils.Fill(ProjectRequestsPage.PR_AddDescription(), Consts.Description);
      await SoftAssert(
        expect.soft(ProjectRequestsPage.PR_AddDescription()).toHaveValue(Consts.Description),
      Strings.PR_DescriptionFieldFilled);
    });

    await allure.step('User is not redirected to the Agency Liaison and proper validation is being displayed.', async () => {
      await ControlUtils.Click(ProjectRequestsPage.PR_NavigateToNextPage());
      await SoftAssert(
        expect.soft(ProjectRequestsPage.PR_AgencyProjIDErrorMessage()).toHaveText('Agency Project ID is required'),
         Strings.PR_ValidationAgencyIDVisible);
      await SoftAssert(
        expect.soft(ProjectRequestsPage.PR_WorkspaceNameErrorMessage()).toHaveText('Workspace Name is required'),
        Strings.PR_WorkspaceValidationVisible);
    });
  });

  await allure.step(Strings.TC_COL_04_SC_2, async () => {
    await allure.step('Navigate to the Project Request Detail tab and fill the mandatory fields i.e. Agency Project ID & WorkspaceName', async () => {
      await ControlUtils.Fill(ProjectRequestsPage.PR_AgencyProjectInput(), Consts.AgencyProjectId);
      await ControlUtils.Fill(ProjectRequestsPage.PR_WorkspaceNameInput(), workspaceName);
      await SoftAssert(
        expect.soft(ProjectRequestsPage.PR_AgencyProjectInput()).toHaveValue(Consts.AgencyProjectId),
         Strings.PR_AgencyProjectIDFilled);
      await SoftAssert(
        expect.soft(ProjectRequestsPage.PR_WorkspaceNameInput()).toHaveValue(workspaceName),
         Strings.PR_WorkspaceNameFilled);
    });

    await allure.step('After clicking next button, user is redirected to the Next Step, Agency Liaison.', async () => {
      await ControlUtils.Click(ProjectRequestsPage.PR_NavigateToNextPage());
      await SoftAssert(
        expect.soft(ProjectRequestsPage.PR_AgencyLiasion()).toBeVisible(), 
        Strings.PR_AgencyLiaisonStepVisible);
    });
  });

  await allure.step(Strings.TC_COL_04_SC_3, async () => {
    await allure.step('Enter data in mandatory fields: Agency Project ID, Workspace Name & Project Description.', async () => {
      await ControlUtils.Click(ProjectRequestsPage.PR_BackBtn());
      await SoftAssert(
        expect.soft(ProjectRequestsPage.PR_Title()).toBeVisible(), 
        Strings.PR_DetailTabVisible);
      await ControlUtils.Clear(ProjectRequestsPage.PR_AgencyProjectInput());
      await ControlUtils.Fill(ProjectRequestsPage.PR_AgencyProjectInput(), Consts.AgencyProjectId);
      await ControlUtils.Clear(ProjectRequestsPage.PR_WorkspaceNameInput());
      // let workspaceName = ControlUtils.generateWorkspaceName();
      await ControlUtils.Fill(ProjectRequestsPage.PR_WorkspaceNameInput(), workspaceName);
      await ControlUtils.Fill(ProjectRequestsPage.PR_AddDescription(), Consts.Description);
      await SoftAssert(
        expect.soft(ProjectRequestsPage.PR_AgencyProjectInput()).toHaveValue(Consts.AgencyProjectId),
         Strings.PR_AgencyProjectInputFilled);
      await SoftAssert(
        expect.soft(ProjectRequestsPage.PR_WorkspaceNameInput()).toHaveValue(workspaceName), 
        Strings.PR_WorkspaceNameInputFilled);
    });

    await allure.step('After clicking next button, user is redirected to the Next Step, Agency Liaison.', async () => {
      await ControlUtils.Click(ProjectRequestsPage.PR_NavigateToNextPage());
      await SoftAssert(
        expect.soft(ProjectRequestsPage.PR_AgencyLiasion()).toBeVisible(),
         Strings.PR_AgencyLiaisonStepVisible);
    });
  });

  await allure.step(Strings.TC_COL_04_SC_4, async () => {
    await allure.step('Back button is visible and enabled', async () => {
      await SoftAssert(
        expect.soft(ProjectRequestsPage.PR_BackBtn()).toBeVisible(), 
        Strings.PR_BackBtnVisible);
      await SoftAssert(
        expect.soft(ProjectRequestsPage.PR_BackBtn()).toBeEnabled(), 
        Strings.PR_BackBtnEnabled);
    });

    await allure.step('Back button is functional', async () => {
      await ControlUtils.Click(ProjectRequestsPage.PR_BackBtn());
      await ControlUtils.Click(ProjectRequestsPage.PR_NavigateToNextPage());
      await SoftAssert(
        expect.soft(ProjectRequestsPage.PR_AgencyLiasion()).toBeVisible(),
         Strings.PR_AgencyLiaisonStepVisible);
    });
  });
});

test("TC_COL_05: Project Request - Agency Liaison / Project Steward step", async () => {
  const workspaceName= ControlUtils.generateWorkspaceName();
  await allure.step(Strings.TC_COL_05_SC_1, async () => {
    await allure.step("The Next button is visible and clickable", async () => {
        await AppFlow.PR_SideNavigation();
        await AppFlow.PR_CreateNewRequestBtn();
        await AppFlow.PR_AcknowledgementStep();
        await AppFlow.PR_ProjectDetailsStep(workspaceName);
      await SoftAssert(await expect.soft(ProjectRequestsPage.PR_NavigateToNextPage()).toBeVisible(),
        Strings.PR_NextButtonVisible
      );
      await  SoftAssert(await expect.soft(ProjectRequestsPage.PR_CheckNextBtnVisibility()).toBeEnabled(),
      Strings.PR_NextButtonEnabled
      );
      await ControlUtils.Click(ProjectRequestsPage.PR_CheckNextBtnVisibility());
    });
    await allure.step("Required Field validations are visible against first name, last name and email fields", async () => {
      await SoftAssert(await expect.soft(ProjectRequestsPage.PR_AFirstNameValidation()).toBeVisible(),
      Strings.PR_FirstNameValidationVisible
      );
      await  SoftAssert(await expect.soft(ProjectRequestsPage.PR_ALastNameValidation()).toBeVisible(),
      Strings.PR_LastNameValidationVisible
      );
      await  SoftAssert(await expect.soft(ProjectRequestsPage.PR_AEmailValidation()).toBeVisible(),
      Strings.PR_EmailValidationVisible
      );
    });
  });

  await allure.step(Strings.TC_COL_05_SC_2, async () => {
    await allure.step("Fill in all the mandatory fields i.e. First name, Last name, Email", async () => {
      
      await ControlUtils.Fill(ProjectRequestsPage.PR_AFirstNameField(), Consts.StewardFirstName);
      await   SoftAssert(await expect.soft(ProjectRequestsPage.PR_AFirstNameField()).toHaveValue(Consts.StewardFirstName),
        Strings.PR_FirstNameFilled
      );
      await ControlUtils.Fill(ProjectRequestsPage.PR_ALastNameField(), Consts.StewardLastName);
      await   SoftAssert(await expect.soft(ProjectRequestsPage.PR_ALastNameField()).toHaveValue (Consts.StewardLastName),
        Strings.PR_LastNameFilled
      );
      await ControlUtils.Fill(ProjectRequestsPage.PR_AEmailField(), Consts.StewardEmail);
      await  SoftAssert(await expect.soft(ProjectRequestsPage.PR_AEmailField()).toHaveValue(Consts.StewardEmail),
        Strings.PR_EmailFilled
      );
    });
    await allure.step("The Next button is visible and clickable", async () => {
      await   SoftAssert(await expect.soft(ProjectRequestsPage.PR_NavigateToNextPage()).toBeVisible(),
      Strings.PR_NextButtonVisible
      );
      await SoftAssert(await expect.soft(ProjectRequestsPage.PR_CheckNextBtnVisibility()).toBeEnabled(),
      Strings.PR_NextButtonEnabled
      );
      await ControlUtils.Click(ProjectRequestsPage.PR_CheckNextBtnVisibility());
    });
    await allure.step("After clicking the Next button, the Project Requestor navigates to the Additional User tab", async () => {
      await   SoftAssert(await expect.soft(ProjectRequestsPage.PR_AdditionalUserstab()).toBeVisible(),
        Strings.PR_AdditionalUsersTabVisible
      );
    });
  });

  await allure.step(Strings.TC_COL_05_SC_3, async () => {
    await allure.step("The back button is visible and enabled", async () => {
      await  SoftAssert(await expect(ProjectRequestsPage.PR_BackBtn()).toBeVisible(),
        Strings.PR_BackBtnVisible
      );
      await   SoftAssert(await expect(ProjectRequestsPage.PR_BackBtn()).toBeEnabled(),
      Strings.PR_BackBtnEnabled
      );
    });
    await allure.step("The user is redirected to Project Details Step on clicking the back button", async () => {
      await ControlUtils.Click(ProjectRequestsPage.PR_BackBtn());
      await  SoftAssert(await expect.soft(ProjectRequestsPage.PR_Title()).toBeVisible(),
      Strings.PR_RedirectionToPreviousStep 
      );
      await ControlUtils.Click(ProjectRequestsPage.PR_CheckNextBtnVisibility());
    });
  });
});

test("TC_COL_06: Verify Project Request - Additional Users step", async () => {
  let workspaceName = ControlUtils.generateWorkspaceName();
  await allure.step(Strings.TC_COL_06_SC_1, async () => {
    await allure.step('Next button is visible and clickable', async () => {
        await AppFlow.PR_SideNavigation();
        await AppFlow.PR_CreateNewRequestBtn();
        await AppFlow.PR_AcknowledgementStep();
        await AppFlow.PR_ProjectDetailsStep(workspaceName);
        await AppFlow.PR_AgencyLiaisonStep();
      await  SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_NextBtn()).toBeVisible(),
        Strings.PR_NextButtonVisible
      );
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_NextBtn()).toBeEnabled(),
        Strings.PR_NextButtonEnabled
      );
      await ControlUtils.Click(ProjectRequestsPage.PR_NextBtn());
    });
    await allure.step('User is redirected to Request Dataset Step', async () => {
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_RequestDatasetHead()).toBeVisible(),
        Strings.PR_RequestDatasetTabVisible
      );
    });
  });
  await allure.step(Strings.TC_COL_06_SC_2, async () => {
    await allure.step('Request Additional User button is visible and clickable', async () => {
      await ControlUtils.Click(ProjectRequestsPage.PR_BackBtn());
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_AdditionalUsersBtn()).toBeVisible(),
        Strings.PR_AdditionalUserButtonVisible 
      );
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_AdditionalUsersBtn()).toBeEnabled(),
        Strings.PR_AdditionalUserButtonEnabled 
      );

      await ControlUtils.Click(ProjectRequestsPage.PR_AdditionalUsersBtn());
    });
    await allure.step('Request the user keeping the mandatory fields empty, error is shown.', async () => {
      await ControlUtils.Click(ProjectRequestsPage.PR_RequestUserBtn());
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_AFirstNameValidation()).toBeVisible(),
        Strings.PR_FirstNameValidationVisible
      );
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_ALastNameValidation()).toBeVisible(),
        Strings.PR_LastNameValidationVisible
      );
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_AEmailValidation()).toBeVisible(),
        Strings.PR_EmailValidationVisible
      );
    });
    await allure.step('Add mandatory Fields i.e. First Name, Last Name , Email.', async () => {
      let AdditionaluserFirstName= ControlUtils.getAdditionalUserFirstName();
      let AdditionaluserLastName= ControlUtils.getAdditionalUserLastName();
      let AdditionaluserEmail= ControlUtils.getAdditionalUserEmail();
      await ControlUtils.Fill(ProjectRequestsPage.PR_AdditionalUserFirstName(), AdditionaluserFirstName);
      await ControlUtils.Fill(ProjectRequestsPage.PR_AdditionalUserLastName(), AdditionaluserLastName);
      await ControlUtils.Fill(ProjectRequestsPage.PR_AdditionalUserEmail(), AdditionaluserEmail);
      await SoftAssert(
        await ProjectRequestsPage.PR_AdditionalUserFirstName().inputValue() === AdditionaluserFirstName,
        Strings.PR_FirstNameFilled
      )
      await SoftAssert(
        await ProjectRequestsPage.PR_AdditionalUserLastName().inputValue() === AdditionaluserLastName,
        Strings.PR_LastNameFilled
      );
      await SoftAssert(
        await ProjectRequestsPage.PR_AdditionalUserEmail().inputValue() === AdditionaluserEmail,                  
        Strings.PR_EmailFilled
      );
    });
    await allure.step('Mark any Checkbox i,e Self Pay, Project Lead, Project Admin', async () => {
      await ControlUtils.Click(ProjectRequestsPage.PR_IsSelfPayCheckbox());
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_IsSelfPayCheckbox()).toBeChecked(),
       Strings.PR_SelfPayCheckboxChecked 
      );
      await ControlUtils.Click(ProjectRequestsPage.PR_IsLeadCheckbox());
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_IsLeadCheckbox()).toBeChecked(),
        Strings.PR_AdminCheckboxChecked
      );
      await ControlUtils.Click(ProjectRequestsPage.PR_IsAdminCheckbox());
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_IsAdminCheckbox()).toBeChecked(),
        Strings.PR_LeadCheckboxChecked
      );
    });
    await allure.step('Request User Button is visible and clickable', async () => {
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_RequestUserBtn()).toBeVisible(),
        Strings.PR_RequestUserButtonVisible
      );
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_RequestUserBtn()).toBeEnabled(),
        Strings.PR_RequestUserButtonEnabled
      );
      await ControlUtils.Click(ProjectRequestsPage.PR_RequestUserBtn());
    });
    await allure.step('The Next button is visible and clickable ', async () => {
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_NextBtn()).toBeVisible(),
        Strings.PR_NextButtonVisible
      );
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_NextBtn()).toBeEnabled(),
        Strings.PR_NextButtonEnabled
      );
      await ControlUtils.Click(ProjectRequestsPage.PR_NextBtn());
    });
    await allure.step('User is on Request Dataset tab', async () => {
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_RequestDatasetTab()).toBeVisible(),
        Strings.PR_RequestDatasetTabVisible
      );
    });
  });
});

test("TC_COL_07: Project Request - Request Dataset Step", async () => {
  let workspaceName= ControlUtils.generateWorkspaceName();
  await allure.step(Strings.TC_COL_07_SC_1, async () => {
        await AppFlow.PR_SideNavigation();
        await AppFlow.PR_CreateNewRequestBtn();
        await AppFlow.PR_AcknowledgementStep();
        await AppFlow.PR_ProjectDetailsStep(workspaceName);
        await AppFlow.PR_AgencyLiaisonStep();
        await AppFlow.PR_AdditionalUsersStep();
    await allure.step('Back button is visible and clickable', async () => {
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_BackBtn()).toBeVisible(),
        Strings.PR_BackBtnVisible
      );
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_BackBtn()).toBeEnabled(),
        Strings.PR_BackBtnEnabled
      );
      await ControlUtils.Click(ProjectRequestsPage.PR_BackBtn());
    });
    await allure.step('User is redirected to the Additional Users step ', async () => {
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_AdditionalUserstab()).toBeVisible(),
        Strings.PR_AdditionalUsersTabVisible
      );
    });
  });
  await allure.step(Strings.TC_COL_07_SC_2, async () => {
    await allure.step('The Next button is visible and clickable', async () => {
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_NextBtn()).toBeVisible(),
        Strings.PR_NextButtonVisible
      );
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_NextBtn()).toBeEnabled(),
        Strings.PR_NextButtonEnabled
      );
      await ControlUtils.Click(ProjectRequestsPage.PR_NextBtn());
    });
    await allure.step('User is redirected to Workspace Details step on clicking Next button', async () => {
      await ControlUtils.Click(ProjectRequestsPage.PR_NextBtn());
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_WorkspaceDetailsTab()).toBeVisible(),
        "User should be redirected to Workspace Details step"
      );
      await ControlUtils.Click(ProjectRequestsPage.PR_BackBtn());
    });
  });

  await allure.step(Strings.TC_COL_07_SC_3, async () => {
    await allure.step('Click on the dataset listed in the table', async () => {
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_DatasetList()).toBeVisible(),
Strings.PR_SelectedDatasetsVisible      );
      await ControlUtils.Click(ProjectRequestsPage.PR_Dataset(Consts.Dataset1));
    });

    await allure.step('The Request Dataset button is visible and clickable', async () => {
        await SoftAssert(
            await expect.soft(ProjectRequestsPage.PR_RequestDatasetBtn()).toBeVisible(),
           Strings.PR_RequestUserButtonVisible
          );
        await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_RequestDatasetBtn()).toBeEnabled(),
       Strings.PR_RequestUserButtonEnabled
      );
      await ControlUtils.Click(ProjectRequestsPage.PR_RequestDatasetBtn());
    });

    await allure.step('Fill the mandatory fields i.e. Name, Description, Reason for Request', async () => {
      await ControlUtils.Fill(ProjectRequestsPage.PR_RequestDatasetReason(), Consts.PR_ReasonForRequest);
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_RequestBtn()).toBeEnabled(),
       Strings.PR_RequestUserButtonEnabled
      );
      await ControlUtils.Click(ProjectRequestsPage.PR_RequestBtn());
    });
  });

  await allure.step(Strings.TC_COL_07_SC_4, async () => {
    await allure.step('User can request multiple datasets', async () => {
      await ControlUtils.Click(ProjectRequestsPage.PR_Dataset(Consts.Dataset2));
      await ControlUtils.Click(ProjectRequestsPage.PR_RequestDatasetBtn());
      await ControlUtils.Fill(ProjectRequestsPage.PR_RequestDatasetReason(), Consts.PR_ReasonForRequest);
      await ControlUtils.Click(ProjectRequestsPage.PR_RequestBtn());
    });

    await allure.step('Requested Datasets listed in selected datasets', async () => {
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_SelectedDatasetList()).toBeVisible(),
        Strings.PR_SelectedDatasetsVisible
      );
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_SelectedDatasetList()).toContainText(Consts.Dataset1),
        Strings.PR_ListContainDataset1
      );
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_SelectedDatasetList()).toContainText(Consts.Dataset2),
        Strings.PR_ListContainDataset2
      );
    });
  });

  await allure.step(Strings.TC_COL_07_SC_5, async () => {
    await allure.step('Next button is visible and clickable', async () => {
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_NextBtn()).toBeVisible(),
        Strings.PR_NextButtonVisible

      );
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_NextBtn()).toBeEnabled(),
        Strings.PR_NextButtonEnabled
      );
      await ControlUtils.Click(ProjectRequestsPage.PR_NextBtn());
    });
    await allure.step('User is redirected to the Workspace Details step', async () => {
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_WorkspaceDetailsTab()).toBeVisible(),
        Strings.PR_WorkspaceDetailsStepVisible
      );
    });
  });
});

test("TC_COL_08: Project Request - Workspace Detail", async () => {
  let workspaceName = ControlUtils.generateWorkspaceName();
  await allure.step(Strings.TC_COL_08_SC_1, async () => {
    await allure.step('The Submit button is visible and clickable', async () => {
        await AppFlow.PR_SideNavigation();
        await AppFlow.PR_CreateNewRequestBtn();
        await AppFlow.PR_AcknowledgementStep();
        await AppFlow.PR_ProjectDetailsStep(workspaceName);
        await AppFlow.PR_AgencyLiaisonStep();
        await AppFlow.PR_AdditionalUsersStep();
        await AppFlow.PR_RequestDatasetStep();
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_SubmitBtn()).toBeVisible(),
       Strings.PR_SubmitButtonVisible
      );
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_SubmitBtn()).toBeEnabled(),
       Strings.PR_SubmitButtonEnabled
      );
    });

    await allure.step('Field validations are displayed against mandatory fields i.e. Workspace data access end date, Workspace performance profile', async () => {
      await ControlUtils.Click(ProjectRequestsPage.PR_SubmitBtn());
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_EndDateValidation()).toBeVisible(),
        Strings.PR_EndDateValidationDisplayed
      );
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_PerformanceProfileValidation()).toBeVisible(),
        Strings.PR_PerformanceProfileValidationDisplayed
      );
    });
  });

  await allure.step(Strings.TC_COL_08_SC_2, async () => {
    await allure.step('Select all the mandatory fields i.e. workspace data access end date & Workspace performance profile.', async () => {
      await ControlUtils.Click(ProjectRequestsPage.PR_WorkspaceAccessEndDate());
      await ControlUtils.Click(ProjectRequestsPage.PR_ChooseEndDate());
      await SoftAssert(
        expect.soft(ProjectRequestsPage.PR_WorkspaceAccessEndDate()).toBeTruthy(),
        Strings.PR_DateSelection 
      );
      await ControlUtils.Click(ProjectRequestsPage.PR_SelectProfile());
      await ControlUtils.Click(ProjectRequestsPage.PR_PowerStream());
      await SoftAssert(
        expect.soft(ProjectRequestsPage.PR_SelectProfile()).toBeTruthy(),
Strings.PR_PerformanceProfileSelected   
   );
    });

    await allure.step('The Submit button is visible and clickable', async () => {
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_SubmitBtn()).toBeVisible(),
        Strings.PR_SubmitButtonVisible
      );
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_SubmitBtn()).toBeEnabled(),
        Strings.PR_SubmitButtonEnabled
      );
      await ControlUtils.Click(ProjectRequestsPage.PR_SubmitBtn());
    });
    await allure.step('Project Request is created and a success toaster is shown', async () => {
      await SoftAssert(
        await expect.soft(ProjectRequestsPage.PR_SuccessMessage()).toBeVisible(),
        Strings.PR_SuccessToasterDisplayed
      );
    });
  });
});

test("TC_COL_09: Verify Created Project Request is displayed on the Projects Requests listing", async () => {
  let workspaceName= ControlUtils.generateWorkspaceName();
  await allure.step(Strings.TC_COL_09_SC_1, async () => {
    await allure.step('Fill the workspace name on the Search field', async () => {
        await AppFlow.PR_SideNavigation();
        await AppFlow.PR_CreateNewRequestBtn();
        await AppFlow.PR_AcknowledgementStep();
        await AppFlow.PR_ProjectDetailsStep(workspaceName);
        await AppFlow.PR_AgencyLiaisonStep();
        await AppFlow.PR_AdditionalUsersStep();
        await AppFlow.PR_RequestDatasetStep();
        await AppFlow.SubmitProjectRequest()
      await ControlUtils.Click(ProjectRequestsPage.PR_SidePanel());
      await ControlUtils.Fill(ProjectRequestsPage.PR_SearchField(), workspaceName);
      await SoftAssert(
        expect.soft(ProjectRequestsPage.PR_SearchField()).toBeTruthy(),
        Strings.PR_WorkspaceNameEnteredInSearchField 
      );
    });
    await allure.step('Project Request is listed and displayed', async () => {
      await SoftAssert(
        await expect(ProjectRequestsPage.PR_SearchResult()).toHaveText(workspaceName),
        Strings.PR_ProjectRequestDisplayed 
      );
    });
  });
    await allure.step(Strings.TC_COL_09_SC_2, async () => {
      await allure.step('Click on View Details button against the Project Request', async () => {
        await SoftAssert(
          await expect(ProjectRequestsPage.PR_ViewDetailsBtn()).toBeVisible(),
          Strings.PR_ViewDetailsButtonVisible 
        );
        await SoftAssert(
          await expect(ProjectRequestsPage.PR_ViewDetailsBtn()).toBeEnabled(),
         Strings.PR_ViewDetailsButtonVisible
        );
        await ControlUtils.Click(ProjectRequestsPage.PR_ViewDetailsBtn());
      });
      await allure.step('The Project Request details are displayed', async () => {
        await ControlUtils.Click(ProjectRequestsPage.PR_ProjectRequestDetails())
        await SoftAssert(
          await expect(ProjectRequestsPage.PR_ProjectRequestDetails()).toBeVisible(),
         Strings.PR_ProjectDetailsPageDisplayed
        );
      });
    });
  });
 test("TC_COL_10: Verify project request approval by Admin", async () => {
    await allure.step(Strings.TC_COL_10_SC_1, async () => {
      await allure.step('Approve Project button is visible and enabled.', async () => {
        const workspaceName = ControlUtils.generateWorkspaceName();   
        await AppFlow.PR_SideNavigation();
        await AppFlow.PR_CreateNewRequestBtn();
        await AppFlow.PR_AcknowledgementStep();
        await AppFlow.PR_ProjectDetailsStep(workspaceName);
        await AppFlow.PR_AgencyLiaisonStep();
        await AppFlow.PR_AdditionalUsersStep();
        await AppFlow.PR_RequestDatasetStep();
        await AppFlow.SubmitProjectRequest()
        await BaseTest.Initialization(Consts.admin.username, Consts.admin.password);
        await AppFlow.searchProjectRequest(workspaceName);
        await SoftAssert(
          expect.soft(ProjectRequestsPage.PR_ApproveProjectBtn()).toBeVisible(),
          Strings.PR_ApproveProjectButtonVisible
        );
        await SoftAssert(
          expect.soft(ProjectRequestsPage.PR_ApproveProjectBtn()).toBeEnabled(),
          Strings.PR_ApproveProjectButtonEnabled
        );
      });
      await allure.step('Click on the Approve button', async () => {
        await ControlUtils.Click(ProjectRequestsPage.PR_ApproveProjectBtn());
      });
      await allure.step('Pop-up is displayed that says "Are you sure you want to approve the request?"', async () => {
        await SoftAssert(
          expect.soft(ProjectRequestsPage.PR_ApproveRequestPopup()).toBeVisible(),
          Strings.PR_ApproveRequestPopupDisplayed
        );

        await SoftAssert(
          expect.soft(ProjectRequestsPage.PR_ApproveRequestPopup()).toHaveText('Are you sure you want to Approve this Project Request?'),
          Strings.PR_ApprovalRequiredStatusDisplayed
        );
        
      });
      await allure.step('Cancel button is visible and enabled.', async () => {
        await SoftAssert(
          expect.soft(ProjectRequestsPage.PR_CancelBtn()).toBeVisible(),
          Strings.PR_CancelButtonVisible
        );
        await SoftAssert(
          expect.soft(ProjectRequestsPage.PR_CancelBtn()).toBeEnabled(),
          Strings.PR_CancelButtonEnabled
        );
      });
      await allure.step('Click on cancel button will close the pop-up and status will remain as Approval_required', async () => {
        await ControlUtils.Click(ProjectRequestsPage.PR_CancelBtn());
        await SoftAssert(
          expect.soft(ProjectRequestsPage.PR_Status()).toHaveText('approval_required'),
          Strings.PR_ApprovalRequiredStatusDisplayed
        );
      })
      await allure.step('Click on the ‘Approve Project’ button again and verify the pop-up appears.', async () => {
        await ControlUtils.Click(ProjectRequestsPage.PR_ApproveProjectBtn());
        await SoftAssert(
          expect.soft(ProjectRequestsPage.PR_ApproveRequestPopup()).toBeVisible(),
          Strings.PR_ApproveRequestPopupDisplayed
        );
      })
      await allure.step('Click on Confirm button should approve the request.', async () => {
        await ControlUtils.Click(ProjectRequestsPage.PR_ConfirmBtn());
        await ControlUtils.Click(ProjectRequestsPage.PR_CancelBtn());
        await SoftAssert(
          expect.soft(ProjectRequestsPage.PR_ApprovedStatus()).toHaveText('approved'),
          Strings.PR_ApprovedStatusDisplayed
        );
      })     
    });
    await allure.step(Strings.TC_COL_10_SC_2, async () => {
      await allure.step('The project is being approved internally and externally.', async () => {
        await ProjectRequestsPage.PR_ApprovedInternally().scrollIntoViewIfNeeded();
        await SoftAssert(
          expect.soft(ProjectRequestsPage.PR_ApprovedInternally()).not.toEqual('-'),
          Strings.PR_ApprovedInternallyDisplayed
        );
        await ProjectRequestsPage.PR_ApprovedExternally().scrollIntoViewIfNeeded();
        await SoftAssert(
          expect.soft(ProjectRequestsPage.PR_ApprovedExternally()).not.toEqual('-'),
          Strings.PR_ApprovedExternallyDisplayed
        );
      })
      await allure.step('he project status is updated to Approved on the Request Detail Page.', async () => {
        await SoftAssert(
          expect.soft(ProjectRequestsPage.PR_ApprovedStatus()).toHaveText('approved'),
          Strings.PR_ApprovedStatusDisplayed
        );

      });
      await allure.step('Navigate to the Users Requested and Datasets Requested tabs and verify that the project status is updated to "Approved".', async () => {
        await ControlUtils.Click(ProjectRequestsPage.PR_UsersRequestedTab());
        await SoftAssert(
          expect.soft(ProjectRequestsPage.PR_ApprovedStatus()).toHaveText('approved'),
          Strings.PR_ApprovedStatusDisplayed
        );
        await ControlUtils.Click(ProjectRequestsPage.PR_DatasetsRequestedTab());
        await SoftAssert(
          expect.soft(ProjectRequestsPage.PR_DatasetsTabApprovalStatus()).toHaveText('approved'),
          Strings.PR_ApprovedStatusDisplayed
        );
        await ControlUtils.Click(ProjectRequestsPage.PR_ListingBackBtn());
      });
      await allure.step('The project status is updated to Approved on the project listing page.', async () => {
        await ProjectRequestsPage.PR_ProjectRequestListingApprovalStatus().scrollIntoViewIfNeeded();
        await SoftAssert(
          expect.soft(ProjectRequestsPage.PR_ProjectRequestListingApprovalStatus()).toHaveText('approved'),
          Strings.PR_ApprovedStatusDisplayed
        );
      });
    });
  });
