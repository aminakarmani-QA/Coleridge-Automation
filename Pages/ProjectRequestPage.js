export class ProjectRequestsPage {
 
  static PR_SidePanel_Identifier = "//span[text()='Project Requests']";
  static PR_Listing_Identifier = "//h1[normalize-space()='Project Requests']";
  static CreatePR_Button_Identifier = "//button[normalize-space()='+ Create New Project Requests']";
  static PR_Title_identifier = "//h1[normalize-space()='New Project Request']";
  static PR_NextBtn_identifier = "//button[normalize-space()='Next']";
  static PR_Checkbox_identifier = "//*[@id='acknowledgement']";
  static PR_CheckboxUnchecked_identifier = "//*[@id='acknowledgement']";
  static PR_ErrorMessage_identifier = "//p[@class='text-red-500 text-sm']";
  static PR_AgencyProjectInput_identifier = "//input[@id='projectIdentifier']";
  static PR_WorkspaceNameInput_identifier = "//input[@id='workspaceName']";
  static PR_Description_identifier = "//textarea[@id='description']";
  static PR_AgencyProjIDErrorMessage_identifier = "//p[normalize-space()='Agency Project ID is required']";
  static PR_WorkspaceNameErrorMessage_identifier = "//p[normalize-space()='Workspace Name is required']";
  static PR_AgencyLiasion_identifier = "//h3[normalize-space()='Agency Liasion / Project Steward']";
  static PR_BackBtn_identifier = "//button[normalize-space()='Back']";
 
  static PR_FirstNameField_identifier = "//input[@id='stewardFirstName']";
  static PR_LastNameField_identifier = "//input[@id='stewardLastName']";
  static PR_EmailField_identifier = "//input[@id='stewardEmail']";
  static PR_AgencyLiasonNextBtn_identifier = "//button[normalize-space()='Next']";
  static PR_FirstNameValidation_identifier = "//p[normalize-space()='First Name is required']";
  static PR_LastNameValidation_identifier = "//p[normalize-space()='Last Name is required']";
  static PR_EmailValidation_identifier = "//p[normalize-space()='Email is required']";
  static PR_AgencyLiasonBackBtn_identifier = "//button[normalize-space()='Back']"
  static PR_AdditionalUserstab_identifier = "//h3[normalize-space()='Additional Users']";
  static PR_RequestDatasethead_identifier = "//div[@class='rounded-lg border bg-card text-card-foreground shadow-sm w-2/3']//div[@class='flex flex-col space-y-1.5 p-6 border-b-2 pb-4 mb-4']"
  static PR_AdditionalUserBtn_identifier = "//button[normalize-space()='+ Add New User']"
 
  static PR_AdditionalUserFirstName_identifier = "//input[@id='firstName']";
  static PR_AdditionalUserLastName_identifier = "//input[@id='lastName']";
  static PR_AdditionalUserEmail_identifier = "//input[@id='email']";
  static PR_AdditionalUserSelfPay_identifier = "//button[@id='isSelfPay']";
  static PR_AdditionalUserAdmin_identifier = "//button[@id='isAdmin']";
  static PR_AdditionalUserLead_identifier = "//button[@id='isLead']";
  static PR_RequestUserBtn_identifier = "//button[normalize-space()='Request User']";
 
  static PR_RequestDatasetTab_identifier = "//h3[normalize-space()='Request Datasets']";
  static PR_ANextBtn_identifier = "//button[normalize-space()='Next']";
 
  static PR_WorkspaceDetailsTab_identifier = "//h3[normalize-space()='Workspace Details']";
 
  static PR_Dataset_list_identifier = "//div[@class='space-y-2 pr-4']";
  static PR_Dataset_ByTitle = (title) => `//div[@class='space-y-2 pr-4']//h3[text()='${title}']/ancestor::div[contains(@class, 'p-3 rounded-lg')]`;
  static PR_DatasetRequestBtn_identifier = "//button[normalize-space()='Request Dataset']";
  static PR_DatasetRequestReasonfield_identifier = "//textarea[@id='reasonForRequest']";
  static PR_RequestBtn_identifier = "//button[normalize-space()='Request']";
  static PR_SelectedDatasetlist_identifier = "//div[@class='space-y-4 pr-4 break-all']";
  static PR_SelectedDataset_identifier = "//div[@class='p-4 border rounded-lg']";
 
  static PR_SubmitBtn_identifier = "//button[normalize-space()='Submit']";
  static PR_EndDateValidation_identifier = "//p[normalize-space()='End date is required']";
  static PR_PerformanceProfileValidation_identifier = "//p[normalize-space()='Performance profile is required']";
  static PR_WorkspaceAccessEndDate_identifier = "//span[normalize-space()='MM-DD-YYYY']";
  static PR_ChooseEndDate_identifier = "//button[@class='rdp-button_reset rdp-button inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus:ring-blue-300 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-9 w-9 p-0 font-normal aria-selected:opacity-100'][normalize-space()='28']"
 
  static PR_SelectProfile_identifier = "//span[text()='Select a profile']";
  static PR_BasicStream_identifier = "//div[@dir='ltr']//div[2]";
  static PR_PowerStream_identifier = "//div[@dir='ltr']//div[2]";
  static PR_IntermediateStream_identifier = "//div[@dir='ltr']//div[3]";
  static PR_SuccessToasterCreation_identifier = "//div[data-testid='toast-notification']";

  static PR_SearchField_identifier = "//input[@placeholder='Search here...']";
  static PR_ViewDetailsBtn_identifier = " //span[normalize-space()='View Details']";
  static PR_SearchResult_identifier = "//tr[contains(@class, 'border-b')]//td[2]//span";
  static PR_ProjectRequestDetails_identifier = "//h1[normalize-space()='Project Request Details']";
  static PR_Status_identifier = "(//div[normalize-space()='approval_required'])[1]";
  static PR_ApproveProjectBtn_identifier = "//button[normalize-space()='Approve Project']";
  static PR_ApproveRequestPopup_identifier = "//p[contains(text(),'Are you sure you want to Approve this Project Request?')]";
  static PR_CancelBtn_identifier = "//button[normalize-space()='Cancel']";
  static PR_ConfirmBtn_identifier = "//button[normalize-space()='Confirm']"
  static PR_ApprovedStatus_identifier =  "//div[text()='approved']";
  static PR_ApprovedInternally_identifier = "//div[normalize-space()='Internally Approved By']";
  static PR_ApprovedExternally_identifier = "//div[normalize-space()='Externally Approved By']";
  static PR_UsersRequestedTab_identifier = "//button[normalize-space()='users requested']";
  static PR_DatasetsRequestedTab_identifier = "//button[normalize-space()='datasets requested']";
  static PR_ApprovalSuccessMessage_identifier = "//div[@class='grid gap-1']";
  static PR_ListingBackBtn_identifier = "//button[@class='cursor-pointer']//*[name()='svg']";
  static PR_DatasetsTabApprovalStatus_identifier = "//h3[text()='Requested Dataset Details']/following-sibling::div[text()='approved']";
  static PR_ProjectRequestListingApprovalStatus_identifier = "//table//tr[1]//div[text()='approved']";
 
    static PR_SidePanel() {
    return global.page.locator(this.PR_SidePanel_Identifier);
  }
  static PR_Listing() {
    return global.page.locator(this.PR_Listing_Identifier);
  }
  static CreatePR_Button() {
    return global.page.locator(this.CreatePR_Button_Identifier);
  }
  static PR_Title() {
    return global.page.locator(this.PR_Title_identifier);
  }
  static PR_CheckNextBtnVisibility() {
    return global.page.locator(this.PR_NextBtn_identifier);
  }
  static PR_Checkbox() {
    return global.page.locator(this.PR_Checkbox_identifier);
  }
  static PR_DetailsTab() {
    return global.page.locator(this.PR_NextBtn_identifier);
  }
  static PR_CheckboxUnchecked() {
    return global.page.locator(this.PR_CheckboxUnchecked_identifier);
  }
  static PR_NavigateToNextPage() {
    return global.page.locator(this.PR_NextBtn_identifier);
  }
  static PR_ErrorMessage() {
    return global.page.locator(this.PR_ErrorMessage_identifier);
  }
  static PR_AgencyProjectInput() {
    return global.page.locator(this.PR_AgencyProjectInput_identifier);
  }
  static PR_WorkspaceNameInput() {
    return global.page.locator(this.PR_WorkspaceNameInput_identifier);
  }
  static PR_AddDescription() {
    return global.page.locator(this.PR_Description_identifier);
  }
  static PR_AgencyProjIDErrorMessage() {
    return global.page.locator(this.PR_AgencyProjIDErrorMessage_identifier);
  }
  static PR_WorkspaceNameErrorMessage() {
    return global.page.locator(this.PR_WorkspaceNameErrorMessage_identifier);
  }
  static PR_AgencyLiasion() {
    return global.page.locator(this.PR_AgencyLiasion_identifier);
  }
  static PR_BackBtn() {
    return global.page.locator(this.PR_BackBtn_identifier);
  }
  static PR_AFirstNameField() {
    return global.page.locator(this.PR_FirstNameField_identifier);
  }
  static PR_ALastNameField() {
    return global.page.locator(this.PR_LastNameField_identifier);
  }
  static PR_AEmailField() {
    return global.page.locator(this.PR_EmailField_identifier);
  }
 
  static PR_AFirstNameValidation() {
    return global.page.locator(this.PR_FirstNameValidation_identifier)
  }
  static PR_ALastNameValidation() {
    return global.page.locator(this.PR_LastNameValidation_identifier)
  }
  static PR_AEmailValidation() {
    return global.page.locator(this.PR_EmailValidation_identifier)
  }
  static PR_AdditionalUserstab() {
    return global.page.locator(this.PR_AdditionalUserstab_identifier);
  }
  static PR_RequestDatasetHead() {
    return global.page.locator(this.PR_RequestDatasethead_identifier);
  }
  static PR_AdditionalUsersBtn() {
    return global.page.locator(this.PR_AdditionalUserBtn_identifier);
  }
  static PR_AdditionalUserFirstName() {
    return global.page.locator(this.PR_AdditionalUserFirstName_identifier);
  }
  static PR_AdditionalUserLastName() {
    return global.page.locator(this.PR_AdditionalUserLastName_identifier);
  }
  static PR_AdditionalUserEmail() {
    return global.page.locator(this.PR_AdditionalUserEmail_identifier);
  }
  static PR_IsSelfPayCheckbox() {
    return global.page.locator(this.PR_AdditionalUserSelfPay_identifier);
  }
  static PR_IsAdminCheckbox() {
    return global.page.locator(this.PR_AdditionalUserAdmin_identifier);
  }
  static PR_IsLeadCheckbox() {
    return global.page.locator(this.PR_AdditionalUserLead_identifier);
  }
  static PR_RequestUserBtn() {
    return global.page.locator(this.PR_RequestUserBtn_identifier);
  }
  static PR_RequestDatasetTab() {
    return global.page.locator(this.PR_RequestDatasetTab_identifier);
  }
  static PR_NextBtn() {
    return global.page.locator(this.PR_NextBtn_identifier);
  }
  static PR_SubmitBtn() {
    return global.page.locator(this.PR_SubmitBtn_identifier);
  }
 
  static PR_WorkspaceDetailsTab() {
    return global.page.locator(this.PR_WorkspaceDetailsTab_identifier);
  }
  static PR_Dataset() {
    return global.page.locator(this.PR_RequestDatasetTab_identifier);
  }
  static PR_DatasetList() {
    return global.page.locator(this.PR_Dataset_list_identifier);
  }
  static PR_Dataset(title) {
    return global.page.locator(this.PR_Dataset_ByTitle(title));
  }
  static PR_RequestDatasetBtn() {
    return global.page.locator(this.PR_DatasetRequestBtn_identifier);
  }
  static PR_RequestDatasetReason() {
    return global.page.locator(this.PR_DatasetRequestReasonfield_identifier);
  }
  static PR_RequestBtn() {
    return global.page.locator(this.PR_RequestBtn_identifier);
  }
  static PR_SelectedDatasetList() {
    return global.page.locator(this.PR_SelectedDatasetlist_identifier);
  }
  static PR_SelectedDataset() {
    return global.page.locator(this.PR_SelectedDataset_identifier);
  }
  static PR_EndDateValidation() {
    return global.page.locator(this.PR_EndDateValidation_identifier);
  }
  static PR_PerformanceProfileValidation() {
    return global.page.locator(this.PR_PerformanceProfileValidation_identifier);
  }
  static PR_WorkspaceAccessEndDate() {
    return global.page.locator(this.PR_WorkspaceAccessEndDate_identifier);
  }
  static PR_ChooseEndDate() {
    return global.page.locator(this.PR_ChooseEndDate_identifier);
  }
  static PR_SelectProfile() {
    return global.page.locator(this.PR_SelectProfile_identifier);
  }
 
  static PR_BasicStream() {
    return global.page.locator(this.PR_BasicStream_identifier);
  }
 
  static PR_PowerStream() {
    return global.page.locator(this.PR_PowerStream_identifier);
  }
  static PR_IntermediateStream() {
    return global.page.locator(this.PR_IntermediateStream_identifier);
  }
  static PR_SuccessMessage() {
    return global.page.locator(this.PR_SuccessToasterCreation_identifier);
  }
  static PR_SearchField() {
    return global.page.locator(this.PR_SearchField_identifier);
  }
  static PR_ViewDetailsBtn() {
    return global.page.locator(this.PR_ViewDetailsBtn_identifier);
  }
  static PR_SearchResult() {
    return global.page.locator(this.PR_SearchResult_identifier);
  }
  static PR_ProjectRequestDetails() {
    return global.page.locator(this.PR_ProjectRequestDetails_identifier);
  }
  static PR_Status() {
    return global.page.locator(this.PR_Status_identifier);
  }
  static PR_ApproveProjectBtn() {
    return global.page.locator(this.PR_ApproveProjectBtn_identifier);
  }
  static PR_CancelBtn() {
    return global.page.locator(this.PR_CancelBtn_identifier);
  }
  static PR_ConfirmBtn() {
    return global.page.locator(this.PR_ConfirmBtn_identifier);
  }
  static PR_ApproveRequestPopup() {
    return global.page.locator(this.PR_ApproveRequestPopup_identifier);
  }
  static PR_ApprovedStatus() {
    return global.page.locator(this.PR_ApprovedStatus_identifier);
  }
  static PR_ApprovedInternally() {
    return global.page.locator(this.PR_ApprovedInternally_identifier);
  }
  static PR_ApprovedExternally() {
    return global.page.locator(this.PR_ApprovedExternally_identifier);
  }
  static PR_UsersRequestedTab() {
    return global.page.locator(this.PR_UsersRequestedTab_identifier);
  }
  static PR_DatasetsRequestedTab() {
    return global.page.locator(this.PR_DatasetsRequestedTab_identifier);
  }
  static PR_ApprovalSuccessMessage(){
    return global.page.locator(this.PR_ApprovalSuccessMessage_identifier);
  }
  static PR_ListingBackBtn() {
    return global.page.locator(this.PR_ListingBackBtn_identifier);
  }
  static PR_DatasetsTabApprovalStatus() {
    return global.page.locator(this.PR_DatasetsTabApprovalStatus_identifier);
  }
  static PR_ProjectRequestListingApprovalStatus (){
    return global.page.locator(this.PR_ProjectRequestListingApprovalStatus_identifier);
  }
 
}