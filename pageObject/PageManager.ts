import { Page } from "@playwright/test";
import { HomePage } from "./Homepage.ts";
import { LoginPage } from "./LoginPage.ts";
import { DeletePage } from "./DeletePage.ts";
export class PageManager {
  private homePage: HomePage;
  private loginPage: LoginPage;
  private deletePage: DeletePage
  constructor( page: Page) {
    this.homePage = new HomePage(page);
    this.loginPage = new LoginPage(page);
    this.deletePage = new DeletePage(page);
  }

  HomePage() {
    return this.homePage;
  }
  LoginPage(){
    return this.loginPage;
  }
  DeletePage(){
    return this.deletePage;
  }

}