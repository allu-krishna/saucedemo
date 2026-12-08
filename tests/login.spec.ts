import { test } from "@playwright/test";
import { standardUser } from "../test-data/users";
import { createInventoryPage, createLoginPage } from "../utils/pageFactory";

test("standard user can log in", async ({ page }) => {
  const loginPage = createLoginPage(page);
  const inventoryPage = createInventoryPage(page);

  await loginPage.goto();
  await loginPage.expectLoginPageVisible();
  await loginPage.login(standardUser.username, standardUser.password);
  await inventoryPage.expectLoaded();
});
