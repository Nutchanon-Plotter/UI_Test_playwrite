import { test, expect } from "@playwright/test";
import { PageManager } from "../pageObject/PageManager.ts";
import * as data from "../utils/data.json" with { type: 'json' };
import { chromium } from 'playwright';
import { waitForDebugger } from "node:inspector";
import { DeletePage } from "../pageObject/DeletePage.ts";
// test("Verify home page is visible successfully", async ({ page })  => {
//   const pageManager = new PageManager(page);
//   const HomePage = pageManager.HomePage();
//   await page.goto(data.baseUrl);
//   await HomePage.verifyHomePageTitle();
// });

// test("Verify 'Login to your account' is visible", async ({ page })  => {
//   const pageManager = new PageManager(page);
//   const HomePage = pageManager.HomePage();
//   const LoginPage = pageManager.LoginPage();
//   await page.goto(data.baseUrl);
//   await HomePage.signupAndLoginClick();
//   await LoginPage.verifyLoginpage();
// });

test("Verify that 'Logged in as username' is visible", async ({ page })  => {
  const pageManager = new PageManager(page);
  const HomePage = pageManager.HomePage();
  const LoginPage = pageManager.LoginPage();
  await page.goto(data.baseUrl);
  await HomePage.signupAndLoginClick();
  await LoginPage.verifyLoginpage();
  await LoginPage.EnterUsernameAndPassword(data.login.email,data.login.password,data.login.name);
});

test("Verify that 'ACCOUNT DELETED!' is visible", async ({ page })  => {
  const pageManager = new PageManager(page);
  const HomePage = pageManager.HomePage();
  const LoginPage = pageManager.LoginPage();
  const DeletePage = pageManager.DeletePage();
  await page.goto(data.baseUrl);
  await HomePage.signupAndLoginClick();
  await LoginPage.verifyLoginpage();
  await LoginPage.EnterUsernameAndPassword(data.login.email,data.login.password,data.login.name);
  await page.waitForTimeout(5000);
  await HomePage.DeleteAccount();
  await DeletePage.verifyDeletePage();
  await page.waitForTimeout(5000);
});