export class HomePage {
   static NavMenu_Identifier = "//div[@class='flex items-center justify-between p-3 h-18']";

   static NavMenuButton() {
      return global.page.locator(this.NavMenu_Identifier);
   }
}
