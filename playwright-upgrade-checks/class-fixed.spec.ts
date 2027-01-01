import { test, Page, Locator } from '@playwright/test';
class LoginPage {
  readonly submit: Locator;
  constructor(private readonly page: Page) {
    this.submit = page.getByRole('button', { name: 'Submit' });
  }
}
test('fixed page object', async ({ page }) => {
  await page.setContent('<button>Submit</button>');
  await new LoginPage(page).submit.click();
});
