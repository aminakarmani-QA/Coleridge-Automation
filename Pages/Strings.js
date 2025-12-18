export class Strings {

    //Test Cases
    static TC_COL_01 = "Verify Project Requests Tab listing for Project Requester";
    static TC_COL_02 = "Verify Create New Project Request button is Working";
    static TC_COL_03 = "Verify Project Request - Acknowledge Step";
    static TC_COL_04 = "Verify Project Details Step while project request creation";
    static TC_COL_05 = "Project Request - Agency Liaison / Project Steward step"
    static TC_COL_06 = "Verify Project Request - Additional Users step";
    static TC_COL_07 = "Verify Project Request - Request Dataset step";
    static TC_COL_08 = "Project Request - Workspace Detail";
    static TC_COL_09 = "Created Project Request is displayed on the Projects Requests listing";
    static TC_COL_10 = " Verify project request approval by Admin";
   
    // Scenarios
    static TC_COL_01_SC_1 = "SC-1: Verify Project Requests Tab listing";

    static TC_COL_02_SC_1 = "SC-1: Create New Project Request button is working";

    static TC_COL_03_SC_1 = "SC-1: Verify the acknowledge step by un-checking the checkbox Acknowledgements";
    static TC_COL_03_SC_2 = "SC-2:Verify the acknowledge step by checking the checkbox Acknowledgements";
    static TC_COL_04_SC_1 = "SC-1: Verify project request details without mandatory fields";
    static TC_COL_04_SC_2 = "SC-2: Verify project request detail with mandatory fields";
    static TC_COL_04_SC_3 = "SC-3: Verify project request details with all fields"
    static TC_COL_04_SC_4 = "SC-4: Verify Back button functionality";

    static TC_COL_05_SC_1 = "SC-1: Verify validations against mandatory fields first name, last name, email on clicking Next button without filling";
    static TC_COL_05_SC_2 = "SC-2: Verify redirection to Additional Users step after filling valid details";
    static TC_COL_05_SC_3 = "SC-3:  Verify Project details opened by clicking Back button";

    static TC_COL_06_SC_1 = "SC-1: Verify redirection to Request Dataset without adding additional user ";
    static TC_COL_06_SC_2 = "SC-2: Verify redirection to Request dataset after adding one user";

    static TC_COL_07_SC_1 = "SC-1:Redirection to Additional Users Step on clicking the Back button";
    static TC_COL_07_SC_2 = "SC-2: Verify redirection to Workspace Details step on clicking Next button without any dataset request";
    static TC_COL_07_SC_3 = "SC-3: Verify user can request one dataset request";
    static TC_COL_07_SC_4 = "SC-4: Verify user can request multiple dataset requests";
    static TC_COL_07_SC_5 = "SC-5: Verify redirection to Workspace Detail step after submitting dataset requests on clicking the Next button"
    static TC_COL_08_SC_1 = "SC-1: Verify validation against mandatory fields by clicking the Submit button";
    static TC_COL_08_SC_2 = "SC_2: Verify redirection by clicking the Submit button after filling in mandatory fields";
    static TC_COL_09_SC_1 = "SC-1: Verify Created Project Request is listed on the Project Requests";
    static TC_COL_09_SC_2 = "SC-2: Project Request Details are visible";
    static TC_COL_10_SC_1 = "SC- 1: Approval Flow for Project Request";
    static TC_COL_10_SC_2 = "SC-2 : Verify Project is Approved internally and externally";


    static PR_ProjectRequeststabVisible = "Project Requests tab is visible in side navigation";
    static PR_ListingDisplayed = "Project Requests listing is displayed";
    static PR_CreatePRButtonVisible = "Create New Project Request button is visible";
    static PR_DetailsVisible = "Project Request Details Step Is Visible";
    static PR_CheckboxUnchecked = "Checkbox is unchecked";
    static PR_NextButtonVisible = "Next button is visible";
    static PR_NextButtonEnabled = "Next button is enabled";
    static PR_ErrorMessageVisible = "Error message is visible";
    static PR_CheckboxChecked = "Checkbox is checked";
    static PR_DetailTabVisible = "Project Detail tab should be visible";
    static PR_TermsValidationVisible = "\"You Must Acknowledge The Terms To Proceed.\" Is Visible";
    static PR_MandatoryFieldEmpty = "Mandatory Fields Are Empty";
    static PR_DescriptionFieldFilled = "Description Field Has Filled Text";
    static PR_ValidationAgencyIDVisible = "Validation Is Displayed: Agency Project ID Is Required";
    static PR_WorkspaceValidationVisible = "Validation Is Displayed: WorkspaceName Is Required";
    static PR_AgencyLiaisonStepVisible = "Agency Liaison / Project Steward Step Is Visible";
    static PR_AgencyProjectIDFilled = "Agency Project ID Field Has Input Value";
    static PR_WorkspaceNameFilled = "Workspace Name Field Has Input Value";
    static PR_DescriptionFieldFilled = "Description Field Has Filled Text";
    static PR_FirstNameValidationVisible = "Validation Is Displayed: First Name Is Required";
    static PR_LastNameValidationVisible = "Validation Is Displayed: Last Name Is Required";
    static PR_EmailValidationVisible = "Validation Is Displayed: Email Is Required";
    static PR_FirstNameFilled = "First Name Field is filled correctly";
    static PR_LastNameFilled = "Last Name Field is filled correctly";
    static PR_EmailFilled = "Email Fieldis filled correctly";
    
    static PR_AgencyProjectInputEmpty = "Agency Project ID input is empty";
    static PR_WorkspaceNameInputEmpty = "Workspace Name input is empty";
    static PR_DescriptionFieldFilled = "Description field is filled";
    static PR_AgencyProjectInputFilled = "Agency Project ID input is filled";
    static PR_WorkspaceNameInputFilled = "Workspace Name input is filled";
    static PR_AdditionalUsersTabVisible = "Additional Users tab is visible";
    static PR_AdditionalUserButtonVisible = "Request Additional User button is visible";
    static PR_AdditionalUserButtonEnabled = "Request Additional User button is enabled";
    static PR_AdditionalUserFieldsEmpty = "Additional User fields are empty";
    static PR_AdditionalUserFirstNameFilled = "Additional User fields are filled";
    static PR_AdditionalUserLastNameFilled = "Additional User fields are filled";
    static PR_AdditionalUserEmailFilled = "Additional User fields are filled";
    static PR_SelfPayCheckboxChecked = "Self Pay checkbox is checked";
    static PR_LeadCheckboxChecked = "Lead checkbox is checked";
    static PR_AdminCheckboxChecked = "Admin checkbox is checked";
    static PR_RequestUserButtonVisible = "Request User button is visible";
    static PR_RequestUserButtonEnabled = "Request User button is enabled";
    static PR_RequestDatasetTabVisible = "Request Dataset tab is visible";
    static PR_RequestButtonEnabled = "Request button is visible";
    static PR_SelectedDatasetsVisible = "Selected datasets list is visible";
    static PR_ListContainDataset1 = "Selected dataset list should contain Dataset1";
    static PR_ListContainDataset2 = "Selected dataset list should contain Dataset2";
    static PR_SubmitButtonVisible = "Submit button should be visible";
    static PR_SubmitButtonEnabled = "Submit button should be enabled";
    static PR_WorkspaceDetailsStepVisible = "Workspace Details step is visible";
    static PR_RequestDatasetButtonVisible = "Request Dataset button is visible";
    
    static PR_EndDateValidationDisplayed = "End Date validation message should be displayed";
    static PR_PerformanceProfileValidationDisplayed = "Performance Profile validation message should be displayed";
    
    static PR_DateSelection = "A date should be selected for the workspace access end date";
    static PR_PerformanceProfileSelected = "Profile selection should be set to 'Basic= 4x8x0 (stream.compute.xlarge)'";
    
    
    
    static PR_BackBtnVisible = "Back button is visible and clickable";
    static PR_BackBtnEnabled = "Back button is Enabled";
    static PR_RedirectionToPreviousStep = "User is redirected to the previous step";
    
    static PR_SuccessToasterDisplayed = "Success toaster is displayed";
    static PR_SuccessToasterMessage = "Success toaster message should be 'Record Created Successfully!'";
    
    static PR_ViewDetailsButtonVisible = "View details button is visible";
    static PR_ViewDetailsButtonEnabled = "View details button is enabled";
    
    static PR_WorkspaceNameEnteredInSearchField = "Workspace name is entered in the search field";
    static PR_ProjectRequestDisplayed = "Project Request is listed and displayed";
    static PR_ProjectDetailsPageDisplayed = "Project Details page is displayed";
    static PR_ApprovalRequiredStatusDisplayed= "Approval Required status is displayed";
    static PR_ApproveProjectButtonVisible = "Approve Project button is visible";
    static PR_ApproveProjectButtonEnabled = "Approve Project button is enabled";
    static PR_ApproveRequestPopupDisplayed = "Approve Request popup is displayed";
    static PR_CancelButtonVisible = "Cancel button is visible";
    static PR_CancelButtonEnabled = "Cancel button is enabled";
    static PR_ApprovedStatusDisplayed = "Approved status is displayed";
    static PR_ApprovedInternallyDisplayed = "Internal Approval name is displayed";
    static PR_ApprovedExternallyDisplayed = "External Approval name is displayed";
    
   static projectRequestListedAndDisplayed = "Project Request is listed and displayed";
};
