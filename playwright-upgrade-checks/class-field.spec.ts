import { test, Page } from '@playwright/test';
class LoginPage {
  readonly submit = this.page.getByRole('button', { name: 'Submit' });
  constructor(private readonly page: Page) {}
}
test('page object with a class field', async ({ page }) => {
  await page.setContent('<button>Submit</button>');
  await new LoginPage(page).submit.click();
});
