import { test, expect } from '@playwright/test';

test.describe('Example.com Regression Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the target URL before each test
    await page.goto('https://example.com');
  });

  test('should validate English text content on the page', async ({ page }) => {
    // This test verifies the main English descriptive text is displayed
    // The page shows this text in multiple languages, but we validate the English version
    const englishText = page.getByText('This domain is for use in documentation examples without needing permission.');
    
    // Verify the English text is visible on the page
    await expect(englishText).toBeVisible();
    
    // Verify the complete English description is present
    const fullDescription = page.getByText(/This domain is for use in documentation examples without needing permission\. This is not a service; avoid relying on it for testing and monitoring purposes\./);
    await expect(fullDescription).toBeVisible();
  });

  test('should validate the Learn more link', async ({ page }) => {
    // This test verifies the "Learn more" link is present and correctly configured
    
    // Find the "Learn more" link by its text content
    const learnMoreLink = page.getByRole('link', { name: 'Learn more' });
    
    // Verify the link is visible on the page
    await expect(learnMoreLink).toBeVisible();
    
    // Verify the link points to the correct URL (IANA help page)
    await expect(learnMoreLink).toHaveAttribute('href', 'https://iana.org/help/example-domains');
  });
});
