import type { Page } from "@playwright/test";
import { InventoryPage } from "../pages/InventoryPage";
import { LoginPage } from "../pages/LoginPage";

export function createLoginPage(page: Page): LoginPage {
  return new LoginPage(page);
}

export function createInventoryPage(page: Page): InventoryPage {
  return new InventoryPage(page);
}
