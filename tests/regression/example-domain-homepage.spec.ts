import { test, expect } from '@playwright/test';

test.describe('example.com homepage', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the example domain homepage before each test
    await page.goto('https://example.com/');
  });

  test('HC1: Page loads with correct title', async ({ page }) => {
    // Verify the page title is set correctly
    await expect(page).toHaveTitle('Example Domain');
  });

  test('HC2: English disclaimer text is displayed', async ({ page }) => {
    // Verify the English version of the disclaimer is visible
    const disclaimerText = 'This domain is for use in documentation examples without needing permission. This is not a service; avoid relying on it for testing and monitoring purposes.';
    
    await expect(page.getByText(disclaimerText, { exact: true })).toBeVisible();
  });

  test('HC3: Multilingual content is present', async ({ page }) => {
    // Verify that multiple language versions are displayed
    // Check for Arabic text (partial match to avoid character encoding issues)
    await expect(page.getByText('النطاق مُخصص للاستخدام')).toBeVisible();
    
    // Check for Chinese text
    await expect(page.getByText('该域名仅用于文档示例')).toBeVisible();
    
    // Check for French text (using partial match to handle special characters)
    await expect(page.getByText('L\'usage de ce domaine est réservé')).toBeVisible();
    
    // Check for Russian text
    await expect(page.getByText('Данный домен предназначен для использования')).toBeVisible();
    
    // Check for Spanish text
    await expect(page.getByText('Este dominio está destinado al uso')).toBeVisible();
  });

  test('HC4: "Learn more" link navigates to IANA documentation', async ({ page }) => {
    // Verify the "Learn more" link exists and has the correct href
    const learnMoreLink = page.getByRole('link', { name: 'Learn more' });
    
    await expect(learnMoreLink).toBeVisible();
    await expect(learnMoreLink).toHaveAttribute('href', 'https://iana.org/help/example-domains');
  });
});
