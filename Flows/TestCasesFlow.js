import { ControlUtils } from "../Pages/ControlUtils";
import { ProjectRequestsPage } from "../Pages/ProjectRequestPage";
export class ProjectRequestFlow{
    static PR_SideNavigation(){
        return ControlUtils.Click(ProjectRequestsPage.PR_SidePanel());
    }


    
}