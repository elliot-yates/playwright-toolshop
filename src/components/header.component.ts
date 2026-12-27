import type { Locator, Page } from '@playwright/test';

// The menu at the top of every page.
export class HeaderComponent {
  readonly signInLink: Locator;
  readonly userMenu: Locator;
  readonly myAccountLink: Locator;
  readonly adminDashboardLink: Locator;

  constructor(page: Page) {
    this.signInLink = page.getByRole('link', { name: 'Sign in' });
    // This button's name is the user's own name, so use the test ID instead.
    this.userMenu = page.getByTestId('nav-menu');
    this.myAccountLink = page.getByRole('link', { name: 'My account' });
    this.adminDashboardLink = page.getByRole('link', { name: 'Dashboard' });
  }

  async openUserMenu(): Promise<void> {
    await this.userMenu.click();
  }
}
