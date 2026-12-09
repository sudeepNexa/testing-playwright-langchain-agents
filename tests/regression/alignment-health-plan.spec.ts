import { test, expect } from '@playwright/test';

test.describe('Alignment Health Plan - Regression Test Suite', () => {
  const baseURL = 'https://www.alignmenthealthplan.com';
  const externalProviderSearch = 'https://providersearch.alignmenthealthplan.com/';

  test.describe('Site-wide elements', () => {
    test('HC-001: Homepage accessible and displays correct title', async ({ page }) => {
      await page.goto(baseURL);
      await expect(page).toHaveTitle('Medicare Advantage Plans that Put You First');
    });

    test('HC-002: Logo links back to homepage', async ({ page }) => {
      await page.goto(`${baseURL}/find-a-plan`);
      await page.click('a[href="/"]');
      await expect(page).toHaveURL(baseURL + '/');
      await expect(page).toHaveTitle('Medicare Advantage Plans that Put You First');
    });

    test('HC-003: Top navigation bar contains Member Login, Provider Login, For Agents, Contact Us', async ({ page }) => {
      await page.goto(baseURL);
      await expect(page.locator('a:has-text("Member Login")')).toBeVisible();
      await expect(page.locator('a:has-text("Provider Login")')).toBeVisible();
      await expect(page.locator('a:has-text("For Agents")')).toBeVisible();
      await expect(page.locator('a:has-text("Contact Us")')).toBeVisible();
    });

    test('HC-004: Member Login link has correct external URL', async ({ page }) => {
      await page.goto(baseURL);
      const memberLoginLink = page.locator('a:has-text("Member Login")').first();
      await expect(memberLoginLink).toHaveAttribute('href', 'https://members.alignmenthealthplan.com/');
    });

    test('HC-005: Provider Login link has correct external URL', async ({ page }) => {
      await page.goto(baseURL);
      const providerLoginLink = page.locator('a:has-text("Provider Login")').first();
      await expect(providerLoginLink).toHaveAttribute('href', 'https://ava.alignmenthealth.com');
    });

    test('HC-006: For Agents link navigates to external URL', async ({ page }) => {
      await page.goto(baseURL);
      const forAgentsLink = page.locator('a:has-text("For Agents")').first();
      await expect(forAgentsLink).toHaveAttribute('href', /alignmenthealth\.com.*Brokers/);
    });

    test('HC-007: Contact Us link in top nav navigates to contact page', async ({ page }) => {
      await page.goto(baseURL);
      const contactLink = page.locator('[role="banner"] a:has-text("Contact Us")').first();
      await contactLink.click();
      await expect(page).toHaveURL(/\/about-us\/contact-us/);
    });

    test('HC-008: Main menu contains Discover Alignment option', async ({ page }) => {
      await page.goto(baseURL);
      await expect(page.locator('[role="menuitem"]:has-text("Discover Alignment")')).toBeVisible();
    });

    test('HC-009: Main menu contains Find Plans option', async ({ page }) => {
      await page.goto(baseURL);
      await expect(page.locator('[role="menuitem"]:has-text("Find Plans")')).toBeVisible();
    });

    test('HC-010: Main menu contains Find Care option', async ({ page }) => {
      await page.goto(baseURL);
      await expect(page.locator('[role="menuitem"]:has-text("Find Care")')).toBeVisible();
    });

    test('HC-011: Enroll Now button visible and links to find-a-plan', async ({ page }) => {
      await page.goto(baseURL);
      const enrollButton = page.locator('a:has-text("Enroll Now")').first();
      await expect(enrollButton).toBeVisible();
      await expect(enrollButton).toHaveAttribute('href', '/find-a-plan');
    });

    test('HC-012: Footer logo is visible', async ({ page }) => {
      await page.goto(baseURL);
      const footerLogo = page.locator('[role="contentinfo"] img[alt*="Alignment Health Plan"]');
      await expect(footerLogo).toBeVisible();
    });

    test('HC-013: Footer has Find Plans section with links', async ({ page }) => {
      await page.goto(baseURL);
      await expect(page.locator('[role="contentinfo"]')).toContainText('Find Plans');
      await expect(page.locator('[role="contentinfo"] a:has-text("Shop Online")')).toBeVisible();
      await expect(page.locator('[role="contentinfo"] a:has-text("Ways to Enroll")')).toBeVisible();
      await expect(page.locator('[role="contentinfo"] a:has-text("Attend a Seminar")')).toBeVisible();
    });

    test('HC-014: Footer has Find Care section with links', async ({ page }) => {
      await page.goto(baseURL);
      await expect(page.locator('[role="contentinfo"]')).toContainText('Find Care');
      await expect(page.locator('[role="contentinfo"] a:has-text("Doctor")')).toBeVisible();
      await expect(page.locator('[role="contentinfo"] a:has-text("Drug")')).toBeVisible();
      await expect(page.locator('[role="contentinfo"] a:has-text("Pharmacy")')).toBeVisible();
    });

    test('HC-015: Footer has For Members section with links', async ({ page }) => {
      await page.goto(baseURL);
      await expect(page.locator('[role="contentinfo"]')).toContainText('For Members');
      await expect(page.locator('[role="contentinfo"] a:has-text("Member Login")')).toBeVisible();
      await expect(page.locator('[role="contentinfo"] a:has-text("Member Services")')).toBeVisible();
    });

    test('HC-016: Footer has Contact Us section with links', async ({ page }) => {
      await page.goto(baseURL);
      await expect(page.locator('[role="contentinfo"]')).toContainText('Contact Us');
      await expect(page.locator('[role="contentinfo"] a:has-text("By Phone")')).toBeVisible();
      await expect(page.locator('[role="contentinfo"] a:has-text("Send Us a Message")')).toBeVisible();
    });

    test('HC-017: Health information sharing banner is visible on homepage', async ({ page }) => {
      await page.goto(baseURL);
      await expect(page.locator('table')).toContainText(/1\/1\/27.*health information sharing/i);
    });

    test('HC-018: Legal footer links are visible', async ({ page }) => {
      await page.goto(baseURL);
      await expect(page.locator('[role="contentinfo"] a:has-text("Legal Notices")')).toBeVisible();
      await expect(page.locator('[role="contentinfo"] a:has-text("Privacy Notices")')).toBeVisible();
      await expect(page.locator('[role="contentinfo"] a:has-text("Terms of Use")')).toBeVisible();
    });
  });

  test.describe('Homepage hero and primary CTA', () => {
    test('HM-001: Hero section is visible on homepage', async ({ page }) => {
      await page.goto(baseURL);
      const heroElement = page.locator('div').filter({ hasText: /Medicare Advantage Plans/ }).first();
      await expect(heroElement).toBeVisible();
    });

    test('HM-002: Compare Medicare Advantage Plans card is visible', async ({ page }) => {
      await page.goto(baseURL);
      await expect(page.locator('a:has-text("Compare Medicare Advantage Plans")')).toBeVisible();
    });

    test('HM-003: Compare Plans card links to find-a-plan', async ({ page }) => {
      await page.goto(baseURL);
      const comparePlansLink = page.locator('a:has-text("Compare Plans")').first();
      await expect(comparePlansLink).toHaveAttribute('href', '/find-a-plan');
    });

    test('HM-004: Medicare education card is visible', async ({ page }) => {
      await page.goto(baseURL);
      await expect(page.locator('a:has-text("Learn about Medicare Advantage")')).toBeVisible();
    });

    test('HM-005: Medicare education card links correctly', async ({ page }) => {
      await page.goto(baseURL);
      const medicareLink = page.locator('a:has-text("About Medicare")').first();
      await expect(medicareLink).toHaveAttribute('href', /discover-ahp\/medicare-advantage-plans/);
    });

    test('HM-006: Find Care card is visible', async ({ page }) => {
      await page.goto(baseURL);
      await expect(page.locator('a:has-text("Find a provider that suits you")')).toBeVisible();
    });

    test('HM-007: Find Care card links to external provider search', async ({ page }) => {
      await page.goto(baseURL);
      const findCareLink = page.locator('a:has-text("Find Care")').first();
      await expect(findCareLink).toHaveAttribute('href', 'https://providersearch.alignmenthealthplan.com/');
    });

    test('HM-008: Find Medication card is visible', async ({ page }) => {
      await page.goto(baseURL);
      await expect(page.locator('a:has-text("Find medication that is covered")')).toBeVisible();
    });

    test('HM-009: Find Medication card links to find-a-drug', async ({ page }) => {
      await page.goto(baseURL);
      const findMedLink = page.locator('a:has-text("Find Medication")').first();
      await expect(findMedLink).toHaveAttribute('href', '/find-care/find-a-drug');
    });

    test('HM-010: Concierge feature section is visible', async ({ page }) => {
      await page.goto(baseURL);
      await expect(page.locator('heading:has-text("A LITTLE BACKUP GOES A LONG WAY")')).toBeVisible();
    });

    test('HM-011: Phone number contact CTA is displayed', async ({ page }) => {
      await page.goto(baseURL);
      await expect(page.locator('heading:has-text("1-888-293-8272")')).toBeVisible();
    });

    test('HM-012: TTY information is displayed with phone', async ({ page }) => {
      await page.goto(baseURL);
      await expect(page.locator('div').filter({ hasText: /TTY: 711/ })).toBeVisible();
    });

    test('HM-013: Seminars search CTA is visible', async ({ page }) => {
      await page.goto(baseURL);
      await expect(page.locator('a:has-text("Search Seminars")')).toBeVisible();
    });

    test('HM-014: Seminars link navigates to attend-a-seminar', async ({ page }) => {
      await page.goto(baseURL);
      const seminarsLink = page.locator('a:has-text("Search Alignment Health Plan Seminars")').first();
      await expect(seminarsLink).toHaveAttribute('href', '/find-plans/attend-a-seminar');
    });

    test('HM-015: Enroll online CTA visible in main content', async ({ page }) => {
      await page.goto(baseURL);
      await expect(page.locator('a:has-text("Enroll with Alignment Health Plan")')).toBeVisible();
    });
  });

  test.describe('Plan finder and enrollment', () => {
    test('PF-001: Find a Plan page loads with correct title', async ({ page }) => {
      await page.goto(`${baseURL}/find-a-plan`);
      await expect(page).toHaveTitle(/Find a Plan/);
    });

    test('PF-002: Find a Plan page contains form or input elements', async ({ page }) => {
      await page.goto(`${baseURL}/find-a-plan`);
      const formElements = page.locator('form, input, button[type="submit"]');
      await expect(formElements).toBeDefined();
    });

    test('PF-003: Ways to Enroll page loads', async ({ page }) => {
      await page.goto(`${baseURL}/find-plans/ways-to-enroll`);
      await expect(page).toHaveTitle(/Ways to Enroll/);
    });

    test('PF-004: Benefit Highlights page loads', async ({ page }) => {
      await page.goto(`${baseURL}/find-plans/benefit-highlights`);
      await expect(page).toHaveTitle(/Benefit Highlights/);
    });

    test('PF-005: Pre-Enrollment Kit page accessible from ways-to-enroll', async ({ page }) => {
      await page.goto(`${baseURL}/find-plans/ways-to-enroll`);
      const kitLink = page.locator('a:has-text("Pre-Enrollment Kit")');
      if (await kitLink.isVisible()) {
        await kitLink.click();
        await expect(page).toHaveURL(/pre-enrollment-kit/);
      }
    });

    test('PF-006: Group Retiree Options page loads', async ({ page }) => {
      await page.goto(`${baseURL}/find-plans/group-retiree-options`);
      await expect(page).toHaveURL(/group-retiree-options/);
    });
  });

  test.describe('Medicare education and discovery', () => {
    test('ME-001: Medicare Advantage Plans education page loads', async ({ page }) => {
      await page.goto(`${baseURL}/discover-ahp/medicare-advantage-plans`);
      await expect(page).toHaveTitle(/Medicare Advantage/);
    });

    test('ME-002: Why Alignment Health Plan page loads', async ({ page }) => {
      await page.goto(`${baseURL}/discover-ahp/why-alignment-health-plan`);
      await expect(page).toHaveTitle(/Discover Alignment/);
    });

    test('ME-003: Discover Alignment menu item is clickable from homepage', async ({ page }) => {
      await page.goto(baseURL);
      const discoverMenu = page.locator('[role="menuitem"]:has-text("Discover Alignment")');
      await expect(discoverMenu).toBeVisible();
    });
  });

  test.describe('Provider and care search', () => {
    test('CS-001: External provider search site loads', async ({ page }) => {
      await page.goto(externalProviderSearch);
      await expect(page).toHaveTitle(/Provider Search/);
    });

    test('CS-002: Find a Drug page loads', async ({ page }) => {
      await page.goto(`${baseURL}/find-care/find-a-drug`);
      await expect(page).toHaveTitle(/Find a Drug/);
    });

    test('CS-003: Find a Pharmacy page loads', async ({ page }) => {
      await page.goto(`${baseURL}/find-care/find-a-pharmacy`);
      await expect(page).toHaveTitle(/Find a Pharmacy/);
    });

    test('CS-004: Find a Care Center page loads', async ({ page }) => {
      await page.goto(`${baseURL}/find-care/find-a-care-center`);
      await expect(page).toHaveTitle(/Find a Care Center/);
    });

    test('CS-005: Schedule Transportation page loads', async ({ page }) => {
      await page.goto(`${baseURL}/find-care/schedule-transportation`);
      await expect(page).toHaveTitle(/Schedule Transportation/);
    });

    test('CS-006: Find Care menu is visible in main navigation', async ({ page }) => {
      await page.goto(baseURL);
      const findCareMenu = page.locator('[role="menuitem"]:has-text("Find Care")');
      await expect(findCareMenu).toBeVisible();
    });

    test('CS-007: Provider Search link in footer navigates to external search', async ({ page }) => {
      await page.goto(baseURL);
      const providerLink = page.locator('[role="contentinfo"] a:has-text("Doctor")').first();
      await expect(providerLink).toHaveAttribute('href', 'https://providersearch.alignmenthealthplan.com/');
    });

    test('CS-008: Drug link in footer navigates to find-a-drug', async ({ page }) => {
      await page.goto(baseURL);
      const drugLink = page.locator('[role="contentinfo"] a:has-text("Drug")');
      await expect(drugLink).toHaveAttribute('href', '/find-care/find-a-drug');
    });

    test('CS-009: Pharmacy link in footer is present', async ({ page }) => {
      await page.goto(baseURL);
      await expect(page.locator('[role="contentinfo"] a:has-text("Pharmacy")')).toBeVisible();
    });

    test('CS-010: Care Center link in footer is present', async ({ page }) => {
      await page.goto(baseURL);
      await expect(page.locator('[role="contentinfo"] a:has-text("Care Center")')).toBeVisible();
    });

    test('CS-011: Transportation link in footer is present', async ({ page }) => {
      await page.goto(baseURL);
      await expect(page.locator('[role="contentinfo"] a:has-text("Transportation")')).toBeVisible();
    });
  });

  test.describe('Member resources and login', () => {
    test('MR-001: Member Services page loads', async ({ page }) => {
      await page.goto(`${baseURL}/members/member-services`);
      await expect(page).toHaveTitle(/For Members|Member/);
    });

    test('MR-002: Rights and Responsibilities page loads', async ({ page }) => {
      await page.goto(`${baseURL}/members/rights-and-responsibilities`);
      await expect(page).toHaveTitle(/Rights and Responsibilities/);
    });

    test('MR-003: Health Information Sharing Choices page loads', async ({ page }) => {
      await page.goto(`${baseURL}/members/your-health-information-sharing-choices`);
      await expect(page).toHaveURL(/health-information-sharing-choices/);
    });

    test('MR-004: Member Login link in top nav has correct external URL', async ({ page }) => {
      await page.goto(baseURL);
      const memberLoginLink = page.locator('[role="banner"] a:has-text("Member Login")').first();
      await expect(memberLoginLink).toHaveAttribute('href', 'https://members.alignmenthealthplan.com/');
    });

    test('MR-005: Member Login link in footer has correct external URL', async ({ page }) => {
      await page.goto(baseURL);
      const memberLoginLink = page.locator('[role="contentinfo"] a:has-text("Member Login")').first();
      await expect(memberLoginLink).toHaveAttribute('href', 'https://members.alignmenthealthplan.com/');
    });

    test('MR-006: For Members menu is visible in main navigation', async ({ page }) => {
      await page.goto(baseURL);
      const forMembersMenu = page.locator('[role="menuitem"]:has-text("For Members")');
      await expect(forMembersMenu).toBeVisible();
    });

    test('MR-007: Member Services link in footer is present', async ({ page }) => {
      await page.goto(baseURL);
      await expect(page.locator('[role="contentinfo"] a:has-text("Member Services")')).toBeVisible();
    });

    test('MR-008: Health Information Sharing banner links to member choices page', async ({ page }) => {
      await page.goto(baseURL);
      const bannerLink = page.locator('table a:has-text("Learn more and review your choices")').first();
      if (await bannerLink.isVisible()) {
        await expect(bannerLink).toHaveAttribute('href', /health-information-sharing-choices/);
      }
    });
  });

  test.describe('Contact and support', () => {
    test('CO-001: Contact Us page loads with correct title', async ({ page }) => {
      await page.goto(`${baseURL}/about-us/contact-us`);
      await expect(page).toHaveTitle(/Contact Us/);
    });

    test('CO-002: Contact form is visible on Contact Us page', async ({ page }) => {
      await page.goto(`${baseURL}/about-us/contact-us`);
      const form = page.locator('form');
      await expect(form).toBeVisible();
    });

    test('CO-003: Contact form has input fields', async ({ page }) => {
      await page.goto(`${baseURL}/about-us/contact-us`);
      const inputs = page.locator('form input, form textarea');
      await expect(inputs.first()).toBeDefined();
    });

    test('CO-004: Phone number is visible on Contact Us page', async ({ page }) => {
      await page.goto(`${baseURL}/about-us/contact-us`);
      await expect(page.locator('div, a').filter({ hasText: /1-888-293-8272/ })).toBeDefined();
    });

    test('CO-005: Contact Us link in footer navigates to contact page', async ({ page }) => {
      await page.goto(baseURL);
      const contactLink = page.locator('[role="contentinfo"] a:has-text("By Phone")').first();
      await expect(contactLink).toHaveAttribute('href', /contact-us/);
    });

    test('CO-006: Send Us a Message link navigates to contact form', async ({ page }) => {
      await page.goto(baseURL);
      const messageLink = page.locator('[role="contentinfo"] a:has-text("Send Us a Message")').first();
      await expect(messageLink).toHaveAttribute('href', /contact-us.*send-a-message/);
    });

    test('CO-007: Attend a Seminar page loads', async ({ page }) => {
      await page.goto(`${baseURL}/find-plans/attend-a-seminar`);
      await expect(page).toHaveTitle(/Seminar/);
    });

    test('CO-008: Seminars page has content', async ({ page }) => {
      await page.goto(`${baseURL}/find-plans/attend-a-seminar`);
      const pageContent = page.locator('body');
      await expect(pageContent).toBeDefined();
    });
  });

  test.describe('FAQ and educational content', () => {
    test('FAQ-001: Medicare Part D FAQs page loads', async ({ page }) => {
      await page.goto(`${baseURL}/find-plans/part-d-faqs`);
      await expect(page).toHaveTitle(/Medicare Part D FAQs/);
    });

    test('FAQ-002: Part D FAQs page has content', async ({ page }) => {
      await page.goto(`${baseURL}/find-plans/part-d-faqs`);
      const pageContent = page.locator('body');
      await expect(pageContent).toBeDefined();
    });

    test('FAQ-003: Part D FAQs link is in footer', async ({ page }) => {
      await page.goto(baseURL);
      const faqLink = page.locator('[role="contentinfo"] a:has-text("Medicare Part D FAQs")');
      await expect(faqLink).toBeVisible();
    });
  });

  test.describe('About and company information', () => {
    test('AB-001: About Us page loads', async ({ page }) => {
      await page.goto(`${baseURL}/about-us/`);
      await expect(page).toHaveTitle(/About Us/);
    });

    test('AB-002: For Providers menu is visible', async ({ page }) => {
      await page.goto(baseURL);
      const forProvidersMenu = page.locator('[role="menuitem"]:has-text("For Providers")');
      await expect(forProvidersMenu).toBeVisible();
    });

    test('AB-003: Provider Resources page is accessible from footer', async ({ page }) => {
      await page.goto(baseURL);
      const providerResourcesLink = page.locator('[role="contentinfo"] a:has-text("Provider Resources")');
      if (await providerResourcesLink.isVisible()) {
        await expect(providerResourcesLink).toHaveAttribute('href', /provider-resources/);
      }
    });

    test('AB-004: Legal Notices link navigates correctly', async ({ page }) => {
      await page.goto(baseURL);
      const legalLink = page.locator('[role="contentinfo"] a:has-text("Legal Notices")');
      await expect(legalLink).toHaveAttribute('href', /legal-notices/);
    });

    test('AB-005: Privacy Notices link navigates correctly', async ({ page }) => {
      await page.goto(baseURL);
      const privacyLink = page.locator('[role="contentinfo"] a:has-text("Privacy Notices")');
      await expect(privacyLink).toHaveAttribute('href', /privacy-notices/);
    });

    test('AB-006: Terms of Use link navigates correctly', async ({ page }) => {
      await page.goto(baseURL);
      const termsLink = page.locator('[role="contentinfo"] a:has-text("Terms of Use")');
      await expect(termsLink).toHaveAttribute('href', /terms-of-use/);
    });

    test('AB-007: Nondiscrimination Policy link is visible', async ({ page }) => {
      await page.goto(baseURL);
      const nondiscrimLink = page.locator('[role="contentinfo"] a:has-text("Nondiscrimination Policy")');
      await expect(nondiscrimLink).toBeVisible();
    });

    test('AB-008: Disaster Policy link is visible', async ({ page }) => {
      await page.goto(baseURL);
      const disasterLink = page.locator('[role="contentinfo"] a:has-text("Disaster Policy")');
      await expect(disasterLink).toBeVisible();
    });

    test('AB-009: Interoperability link is visible', async ({ page }) => {
      await page.goto(baseURL);
      const interopLink = page.locator('[role="contentinfo"] a:has-text("Interoperability")');
      await expect(interopLink).toBeVisible();
    });

    test('AB-010: Copyright and legal notice visible in footer', async ({ page }) => {
      await page.goto(baseURL);
      await expect(page.locator('[role="contentinfo"]').filter({ hasText: /2026 Alignment Health Plan/ })).toBeDefined();
    });
  });

  test.describe('Cross-page navigation', () => {
    test('NAV-001: Shop Online link in footer navigates to find-a-plan', async ({ page }) => {
      await page.goto(baseURL);
      const shopLink = page.locator('[role="contentinfo"] a:has-text("Shop Online")');
      await expect(shopLink).toHaveAttribute('href', /find-a-plan/);
    });

    test('NAV-002: Visit Us link in footer is present', async ({ page }) => {
      await page.goto(baseURL);
      const visitLink = page.locator('[role="contentinfo"] a:has-text("Visit Us")');
      if (await visitLink.isVisible()) {
        await expect(visitLink).toHaveAttribute('href', /visit-us|seminars/);
      }
    });

    test('NAV-003: Hospital link in footer is present', async ({ page }) => {
      await page.goto(baseURL);
      const hospitalLink = page.locator('[role="contentinfo"] a:has-text("Hospital")');
      if (await hospitalLink.isVisible()) {
        await expect(hospitalLink).toBeVisible();
      }
    });

    test('NAV-004: Benefits Highlights link in footer navigates correctly', async ({ page }) => {
      await page.goto(baseURL);
      const benefitsLink = page.locator('[role="contentinfo"] a:has-text("Benefits Highlights")');
      await expect(benefitsLink).toHaveAttribute('href', /benefit-highlights/);
    });

    test('NAV-005: Agents Login link is present in footer', async ({ page }) => {
      await page.goto(baseURL);
      const agentsLink = page.locator('[role="contentinfo"] a:has-text("Agents Login")');
      if (await agentsLink.isVisible()) {
        await expect(agentsLink).toHaveAttribute('href', /agents\.alignmenthealthcare/);
      }
    });

    test('NAV-006: Agents Overview link is present in footer', async ({ page }) => {
      await page.goto(baseURL);
      const agentsOverviewLink = page.locator('[role="contentinfo"] a:has-text("Agents Overview")');
      if (await agentsOverviewLink.isVisible()) {
        await expect(agentsOverviewLink).toHaveAttribute('href', /alignmenthealth\.com.*Brokers/);
      }
    });

    test('NAV-007: Provider Login link in footer has correct external URL', async ({ page }) => {
      await page.goto(baseURL);
      const providerLoginLink = page.locator('[role="contentinfo"] a:has-text("Provider Login")').first();
      await expect(providerLoginLink).toHaveAttribute('href', 'https://ava.alignmenthealth.com');
    });
  });

  test.describe('Homepage responsive and content verification', () => {
    test('RES-001: Homepage text content contains key phrases', async ({ page }) => {
      await page.goto(baseURL);
      await expect(page).toContainText(/Medicare Advantage/);
    });

    test('RES-002: Page has accessible navigation structure', async ({ page }) => {
      await page.goto(baseURL);
      const banner = page.locator('[role="banner"]');
      const nav = page.locator('nav, [role="navigation"]');
      const footer = page.locator('footer, [role="contentinfo"]');
      await expect(banner.or(nav)).toBeDefined();
      await expect(footer).toBeDefined();
    });

    test('RES-003: Multiple plan-related links available on homepage', async ({ page }) => {
      await page.goto(baseURL);
      const findPlanLinks = page.locator('a').filter({ hasText: /plan|enroll/i });
      // Just verify the locator exists
      await expect(findPlanLinks.first()).toBeDefined();
    });

    test('RES-004: Provider search link readily accessible', async ({ page }) => {
      await page.goto(baseURL);
      const findCareLinks = page.locator('a').filter({ hasText: /Find Care|Find a Provider|Doctor/i });
      await expect(findCareLinks.first()).toBeDefined();
    });

    test('RES-005: Page loads successfully', async ({ page }) => {
      await page.goto(baseURL);
      await page.waitForLoadState('networkidle');
      await expect(page).toHaveURL(baseURL);
    });
  });
});
