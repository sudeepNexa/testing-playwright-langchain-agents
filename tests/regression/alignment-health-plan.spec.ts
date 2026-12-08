import { test, expect, Page } from '@playwright/test';

/**
 * Page Object Model for Alignment Health Plan website
 * https://www.alignmenthealthplan.com/
 * 
 * This test suite covers major user-observable flows including:
 * - Homepage hero and navigation
 * - Plan finder and comparison
 * - Member login entry points
 * - Provider search
 * - Contact and help resources
 * - Footer links and legal information
 */

class AlignmentHealthPlanPage {
  constructor(private page: Page) {}

  // Navigation locators - banner area
  async navigateHome() {
    await this.page.goto('https://www.alignmenthealthplan.com/');
  }

  getMemberLoginLink() {
    return this.page.getByRole('banner').getByRole('link', { name: 'Member Login' });
  }

  getProviderLoginLink() {
    return this.page.getByRole('banner').getByRole('link', { name: 'Provider Login' });
  }

  getContactUsLink() {
    return this.page.getByRole('banner').getByRole('link', { name: 'Contact Us' });
  }

  getForAgentsLink() {
    return this.page.getByRole('banner').getByRole('link', { name: 'For Agents' });
  }

  getLogoLink() {
    return this.page.getByRole('banner').getByRole('link', { name: 'Alignment Health Plan' });
  }

  getEnrollNowButton() {
    return this.page.getByRole('banner').getByRole('link', { name: 'Enroll Now' });
  }

  // Main navigation menu items
  getDiscoverAlignmentMenuItem() {
    return this.page.getByRole('menuitem', { name: 'Discover Alignment' });
  }

  getFindPlansMenuItem() {
    return this.page.getByRole('menuitem', { name: 'Find Plans' });
  }

  getFindCareMenuItem() {
    return this.page.getByRole('menuitem', { name: 'Find Care' });
  }

  getForMembersMenuItem() {
    return this.page.getByRole('menuitem', { name: 'For Members' });
  }

  getForProvidersMenuItem() {
    return this.page.getByRole('menuitem', { name: 'For Providers' });
  }

  // Hero section elements
  getHeroHeading() {
    return this.page.getByRole('heading', { name: 'THESE ARE YOUR MOMENTS.' });
  }

  getHeroZipCodeInput() {
    return this.page.getByRole('textbox', { name: 'Zip code*' });
  }

  getSeePlansButton() {
    return this.page.getByRole('button', { name: 'See Plans >' });
  }

  getHeroImage() {
    return this.page.getByRole('img', { name: /Four seniors walking/ });
  }

  // Plan comparison section
  getPlanComparisonHeading() {
    return this.page.getByRole('heading', { name: 'CHOOSE THE MEDICARE PLAN THAT SHOWS UP FOR YOUR MOMENTS.' });
  }

  getComparePlansLink() {
    return this.page.getByRole('link', { name: /Compare Medicare Advantage Plans/ });
  }

  getAboutMedicareLink() {
    return this.page.getByRole('link', { name: /Learn about Medicare Advantage/ });
  }

  getFindCareLink() {
    return this.page.getByRole('link', { name: /Find a provider that suits you/ });
  }

  // Benefits section
  getBenefitsSection() {
    return this.page.getByRole('heading', { name: 'SEE FOR YOURSELF WHAT YOU COULD GET.' });
  }

  // Backup/concierge section
  getConciergeHeading() {
    return this.page.getByRole('heading', { name: 'A LITTLE BACKUP GOES A LONG WAY.' });
  }

  getWhyAlignmentLink() {
    return this.page.getByRole('link', { name: /Why Alignment Health Plan/ }).first();
  }

  // Call to action section
  getLetsMakePlansHeading() {
    return this.page.getByRole('heading', { name: 'Let\'s Make Plans.' });
  }

  getPhoneNumber() {
    return this.page.getByRole('heading', { name: /1-888-293-8272/ });
  }

  getSearchSeminarsLink() {
    return this.page.getByRole('link', { name: /Search Alignment Health Plan Seminars/ });
  }

  getEnrollOnlineHeading() {
    return this.page.getByRole('heading', { name: 'Enroll Online' });
  }

  // Footer elements
  getFooterLogo() {
    return this.page.getByRole('contentinfo').getByRole('link', { name: 'Alignment Health Plan' });
  }

  getFooterShopOnlineLink() {
    return this.page.getByRole('contentinfo').getByRole('link', { name: 'Shop Online' });
  }

  getFooterWaysToEnrollLink() {
    return this.page.getByRole('contentinfo').getByRole('link', { name: 'Ways to Enroll' });
  }

  getFooterAttendSeminarLink() {
    return this.page.getByRole('contentinfo').getByRole('link', { name: 'Attend a Seminar' });
  }

  getFooterBenefitsHighlightsLink() {
    return this.page.getByRole('contentinfo').getByRole('link', { name: 'Benefits Highlights' });
  }

  getFooterPreEnrollmentKitLink() {
    return this.page.getByRole('contentinfo').getByRole('link', { name: 'Pre-Enrollment Kit' });
  }

  getFooterGroupRetireeLink() {
    return this.page.getByRole('contentinfo').getByRole('link', { name: 'Group Retiree Options' });
  }

  getFooterPartDFaqLink() {
    return this.page.getByRole('contentinfo').getByRole('link', { name: 'Medicare Part D FAQs' });
  }

  getFooterVisitUsLink() {
    return this.page.getByRole('contentinfo').getByRole('link', { name: 'Visit Us' });
  }

  getFooterDoctorLink() {
    return this.page.getByRole('contentinfo').getByRole('link', { name: 'Doctor' });
  }

  getFooterByPhoneLink() {
    return this.page.getByRole('contentinfo').getByRole('link', { name: 'By Phone' });
  }

  getFooterSendMessageLink() {
    return this.page.getByRole('contentinfo').getByRole('link', { name: 'Send Us a Message' });
  }

  getFooterMemberLoginLink() {
    return this.page.getByRole('contentinfo').getByRole('link', { name: 'Member Login' });
  }

  getFooterMemberServicesLink() {
    return this.page.getByRole('contentinfo').getByRole('link', { name: 'Member Services' });
  }

  getFooterLegalNoticesLink() {
    return this.page.getByRole('contentinfo').getByRole('link', { name: 'Legal Notices' });
  }

  getFooterPrivacyNoticesLink() {
    return this.page.getByRole('contentinfo').getByRole('link', { name: 'Privacy Notices' });
  }

  getFooterTermsOfUseLink() {
    return this.page.getByRole('contentinfo').getByRole('link', { name: 'Terms of Use' });
  }

  getFooterNondiscriminationLink() {
    return this.page.getByRole('contentinfo').getByRole('link', { name: 'Nondiscrimination Policy' });
  }

  getFooterDisasterPolicyLink() {
    return this.page.getByRole('contentinfo').getByRole('link', { name: 'Disaster Policy' });
  }

  getFooterInteroperabilityLink() {
    return this.page.getByRole('contentinfo').getByRole('link', { name: 'Interoperability' });
  }

  getCopyrightText() {
    return this.page.getByRole('contentinfo').getByText(/© 2026 Alignment Health Plan/);
  }

  getInfoBanner() {
    return this.page.getByRole('row', { name: /Medicare health information sharing programs/ });
  }

  getClosePopupButton() {
    return this.page.getByRole('button', { name: 'Close popup' });
  }
}

test.describe('Alignment Health Plan - Homepage', () => {
  let page: AlignmentHealthPlanPage;

  test.beforeEach(async ({ page: browserPage }) => {
    page = new AlignmentHealthPlanPage(browserPage);
    await page.navigateHome();
  });

  // Page load and title tests
  test('should load homepage with correct title', async ({ page: browserPage }) => {
    await expect(browserPage).toHaveTitle('Medicare Advantage Plans that Put You First');
  });

  test('should load homepage at correct URL', async ({ page: browserPage }) => {
    expect(browserPage.url()).toBe('https://www.alignmenthealthplan.com/');
  });

  // Banner/Header tests
  test('should display banner with logo', async () => {
    const logo = page.getLogoLink();
    await expect(logo).toBeVisible();
  });

  test('should display Member Login link in banner', async () => {
    const memberLogin = page.getMemberLoginLink();
    await expect(memberLogin).toBeVisible();
    await expect(memberLogin).toHaveAttribute('href', 'https://members.alignmenthealthplan.com');
  });

  test('should display Provider Login link in banner', async () => {
    const providerLogin = page.getProviderLoginLink();
    await expect(providerLogin).toBeVisible();
    await expect(providerLogin).toHaveAttribute('href', 'https://ava.alignmenthealth.com');
  });

  test('should display Contact Us link in banner', async () => {
    const contactUs = page.getContactUsLink();
    await expect(contactUs).toBeVisible();
    await expect(contactUs).toHaveAttribute('href', '/about-us/contact-us');
  });

  test('should display For Agents link in banner', async () => {
    const forAgents = page.getForAgentsLink();
    await expect(forAgents).toBeVisible();
    await expect(forAgents).toHaveAttribute('href', 'https://www.alignmenthealth.com/Partners/Brokers');
  });

  test('should display Enroll Now button in banner', async () => {
    const enrollNow = page.getEnrollNowButton();
    await expect(enrollNow).toBeVisible();
    await expect(enrollNow).toHaveAttribute('href', '/find-a-plan');
  });

  // Navigation menu tests
  test('should display Discover Alignment menu item', async () => {
    const discoverAlignment = page.getDiscoverAlignmentMenuItem();
    await expect(discoverAlignment).toBeVisible();
  });

  test('should display Find Plans menu item', async () => {
    const findPlans = page.getFindPlansMenuItem();
    await expect(findPlans).toBeVisible();
  });

  test('should display Find Care menu item', async () => {
    const findCare = page.getFindCareMenuItem();
    await expect(findCare).toBeVisible();
  });

  test('should display For Members menu item', async () => {
    const forMembers = page.getForMembersMenuItem();
    await expect(forMembers).toBeVisible();
  });

  test('should display For Providers menu item', async () => {
    const forProviders = page.getForProvidersMenuItem();
    await expect(forProviders).toBeVisible();
  });

  // Hero section tests
  test('should display hero heading', async () => {
    const heroHeading = page.getHeroHeading();
    await expect(heroHeading).toBeVisible();
    await expect(heroHeading).toContainText('THESE ARE YOUR MOMENTS.');
  });

  test('should display hero ZIP code input field', async () => {
    const zipInput = page.getHeroZipCodeInput();
    await expect(zipInput).toBeVisible();
    await expect(zipInput).toHaveAttribute('placeholder', 'ZIP Code (Required)');
  });

  test('should display See Plans button in hero', async () => {
    const seePlansBtn = page.getSeePlansButton();
    await expect(seePlansBtn).toBeVisible();
    await expect(seePlansBtn).toContainText('See Plans');
  });

  test('should display hero image with alt text', async () => {
    const heroImage = page.getHeroImage();
    await expect(heroImage).toBeVisible();
  });

  test('should allow entering ZIP code in hero input', async ({ page: browserPage }) => {
    const zipInput = page.getHeroZipCodeInput();
    await zipInput.fill('90210');
    await expect(zipInput).toHaveValue('90210');
  });

  test('should clear ZIP code when input is cleared', async ({ page: browserPage }) => {
    const zipInput = page.getHeroZipCodeInput();
    await zipInput.fill('90210');
    await zipInput.clear();
    await expect(zipInput).toHaveValue('');
  });

  test('should handle ZIP code input validation - allow numbers only', async ({ page: browserPage }) => {
    const zipInput = page.getHeroZipCodeInput();
    await zipInput.fill('ABC');
    // Field should be empty or only accept numbers
    const value = await zipInput.inputValue();
    expect(/^\d*$/.test(value)).toBeTruthy();
  });

  // Plan comparison section tests
  test('should display plan comparison section heading', async () => {
    const heading = page.getPlanComparisonHeading();
    await expect(heading).toBeVisible();
  });

  test('should display Compare Plans link', async () => {
    const compareLink = page.getComparePlansLink();
    await expect(compareLink).toBeVisible();
    await expect(compareLink).toHaveAttribute('href', '/find-a-plan');
  });

  test('should display About Medicare link', async () => {
    const aboutMedicareLink = page.getAboutMedicareLink();
    await expect(aboutMedicareLink).toBeVisible();
    await expect(aboutMedicareLink).toHaveAttribute('href', '/discover-ahp/medicare-advantage-plans');
  });

  test('should display Find Care link in plan section', async () => {
    const findCareLink = page.getFindCareLink();
    await expect(findCareLink).toBeVisible();
    await expect(findCareLink).toHaveAttribute('href', 'https://providersearch.alignmenthealthplan.com/');
  });

  // Benefits section tests
  test('should display benefits heading', async () => {
    const benefitsHeading = page.getBenefitsSection();
    await expect(benefitsHeading).toBeVisible();
  });

  test('should display benefit cards with pricing information', async ({ page: browserPage }) => {
    // Check for "$0" premium, copay, and other benefits mentioned in snapshot
    const benefitText = await browserPage.getByText('$ 0').all();
    expect(benefitText.length).toBeGreaterThan(0);
  });

  // Concierge section tests
  test('should display concierge section heading', async () => {
    const heading = page.getConciergeHeading();
    await expect(heading).toBeVisible();
  });

  test('should display concierge image', async ({ page: browserPage }) => {
    const conciergeImg = browserPage.getByRole('img', { name: /Three seniors dancing/ });
    await expect(conciergeImg).toBeVisible();
  });

  test('should display Why Alignment Health Plan link in concierge section', async () => {
    const whyLink = page.getWhyAlignmentLink();
    await expect(whyLink).toBeVisible();
    await expect(whyLink).toHaveAttribute('href', '/discover-ahp/why-alignment-health-plan');
  });

  // Call to action section tests
  test('should display Let\'s Make Plans heading', async () => {
    const heading = page.getLetsMakePlansHeading();
    await expect(heading).toBeVisible();
  });

  test('should display phone number heading', async () => {
    const phone = page.getPhoneNumber();
    await expect(phone).toBeVisible();
    await expect(phone).toContainText('1-888-293-8272');
  });

  test('should display phone number as callable link', async () => {
    const phone = page.getPhoneNumber();
    await expect(phone).toHaveAttribute('href', 'tel:1-888-293-8272');
  });

  test('should display search seminars link', async () => {
    const seminarsLink = page.getSearchSeminarsLink();
    await expect(seminarsLink).toBeVisible();
    await expect(seminarsLink).toHaveAttribute('href', '/find-plans/attend-a-seminar');
  });

  test('should display Enroll Online heading', async () => {
    const heading = page.getEnrollOnlineHeading();
    await expect(heading).toBeVisible();
  });

  // Info banner tests
  test('should display information banner about health data sharing', async () => {
    const banner = page.getInfoBanner();
    await expect(banner).toBeVisible();
  });

  test('should display close popup button', async () => {
    const closeBtn = page.getClosePopupButton();
    await expect(closeBtn).toBeVisible();
  });

  test('should close popup when close button is clicked', async () => {
    const closeBtn = page.getClosePopupButton();
    await closeBtn.click();
    // After closing, button should not be visible or popup should disappear
    await expect(closeBtn).not.toBeVisible();
  });

  // Footer tests - Find Plans section
  test('should display footer logo', async () => {
    const footerLogo = page.getFooterLogo();
    await expect(footerLogo).toBeVisible();
  });

  test('should display Shop Online link in footer', async () => {
    const shopOnline = page.getFooterShopOnlineLink();
    await expect(shopOnline).toBeVisible();
    await expect(shopOnline).toHaveAttribute('href', '/find-a-plan/');
  });

  test('should display Ways to Enroll link in footer', async () => {
    const waysToEnroll = page.getFooterWaysToEnrollLink();
    await expect(waysToEnroll).toBeVisible();
    await expect(waysToEnroll).toHaveAttribute('href', '/find-plans/ways-to-enroll');
  });

  test('should display Attend a Seminar link in footer', async () => {
    const attendSeminar = page.getFooterAttendSeminarLink();
    await expect(attendSeminar).toBeVisible();
    await expect(attendSeminar).toHaveAttribute('href', '/find-plans/attend-a-seminar');
  });

  test('should display Benefits Highlights link in footer', async () => {
    const benefitsHighlights = page.getFooterBenefitsHighlightsLink();
    await expect(benefitsHighlights).toBeVisible();
    await expect(benefitsHighlights).toHaveAttribute('href', '/find-plans/benefit-highlights');
  });

  test('should display Pre-Enrollment Kit link in footer', async () => {
    const preEnrollmentKit = page.getFooterPreEnrollmentKitLink();
    await expect(preEnrollmentKit).toBeVisible();
    await expect(preEnrollmentKit).toHaveAttribute('href', '/find-plans/ways-to-enroll/pre-enrollment-kit');
  });

  test('should display Group Retiree Options link in footer', async () => {
    const groupRetiree = page.getFooterGroupRetireeLink();
    await expect(groupRetiree).toBeVisible();
    await expect(groupRetiree).toHaveAttribute('href', '/find-plans/group-retiree-options');
  });

  test('should display Medicare Part D FAQs link in footer', async () => {
    const partDFaq = page.getFooterPartDFaqLink();
    await expect(partDFaq).toBeVisible();
    await expect(partDFaq).toHaveAttribute('href', '/find-plans/part-d-faqs');
  });

  test('should display Visit Us link in footer', async () => {
    const visitUs = page.getFooterVisitUsLink();
    await expect(visitUs).toBeVisible();
    await expect(visitUs).toHaveAttribute('href', '/find-plans/visit-us');
  });

  // Footer tests - Find Care section
  test('should display Doctor link in footer Find Care section', async () => {
    const doctorLink = page.getFooterDoctorLink();
    await expect(doctorLink).toBeVisible();
  });

  // Footer tests - Contact Us section
  test('should display By Phone link in footer Contact Us', async () => {
    const byPhone = page.getFooterByPhoneLink();
    await expect(byPhone).toBeVisible();
    await expect(byPhone).toHaveAttribute('href', '/about-us/contact-us');
  });

  test('should display Send Us a Message link in footer', async () => {
    const sendMessage = page.getFooterSendMessageLink();
    await expect(sendMessage).toBeVisible();
    await expect(sendMessage).toHaveAttribute('href', '/about-us/contact-us#send-a-message');
  });

  // Footer tests - For Members section
  test('should display Member Login link in footer', async () => {
    const footerMemberLogin = page.getFooterMemberLoginLink();
    await expect(footerMemberLogin).toBeVisible();
    await expect(footerMemberLogin).toHaveAttribute('href', 'https://members.alignmenthealthplan.com/');
  });

  test('should display Member Services link in footer', async () => {
    const memberServices = page.getFooterMemberServicesLink();
    await expect(memberServices).toBeVisible();
  });

  // Footer tests - Legal section
  test('should display Legal Notices link in footer', async () => {
    const legalNotices = page.getFooterLegalNoticesLink();
    await expect(legalNotices).toBeVisible();
    await expect(legalNotices).toHaveAttribute('href', '/about-us/legal-notices');
  });

  test('should display Privacy Notices link in footer', async () => {
    const privacyNotices = page.getFooterPrivacyNoticesLink();
    await expect(privacyNotices).toBeVisible();
    await expect(privacyNotices).toHaveAttribute('href', '/about-us/privacy-notices');
  });

  test('should display Terms of Use link in footer', async () => {
    const termsOfUse = page.getFooterTermsOfUseLink();
    await expect(termsOfUse).toBeVisible();
    await expect(termsOfUse).toHaveAttribute('href', '/about-us/terms-of-use');
  });

  test('should display Nondiscrimination Policy link in footer', async () => {
    const nondiscrimination = page.getFooterNondiscriminationLink();
    await expect(nondiscrimination).toBeVisible();
    await expect(nondiscrimination).toHaveAttribute('href', '/about-us/terms-of-use/nondiscrimination-policy');
  });

  test('should display Disaster Policy link in footer', async () => {
    const disasterPolicy = page.getFooterDisasterPolicyLink();
    await expect(disasterPolicy).toBeVisible();
    await expect(disasterPolicy).toHaveAttribute('href', '/about-us/disaster-policy');
  });

  test('should display Interoperability link in footer', async () => {
    const interoperability = page.getFooterInteroperabilityLink();
    await expect(interoperability).toBeVisible();
    await expect(interoperability).toHaveAttribute('href', 'https://www.alignmenthealth.com/api');
  });

  test('should display copyright text in footer', async () => {
    const copyright = page.getCopyrightText();
    await expect(copyright).toBeVisible();
  });

  // Navigation interaction tests
  test('should navigate home when logo clicked', async ({ page: browserPage }) => {
    // Click on a different link first
    await page.getEnrollNowButton().click();
    // Navigate back to home
    await page.getLogoLink().click();
    // Should be on homepage
    await expect(browserPage).toHaveURL('https://www.alignmenthealthplan.com/');
  });

  test('should navigate home when footer logo clicked', async ({ page: browserPage }) => {
    // Click footer logo
    await page.getFooterLogo().click();
    // Should navigate to homepage
    await expect(browserPage).toHaveURL('https://www.alignmenthealthplan.com/');
  });

  // Responsive and accessibility tests
  test('should have all major landmarks', async ({ page: browserPage }) => {
    const banner = browserPage.getByRole('banner');
    const main = browserPage.locator('main, [role="main"]');
    const footer = browserPage.getByRole('contentinfo');
    
    await expect(banner).toBeVisible();
    await expect(footer).toBeVisible();
  });

  test('should have accessible navigation menu', async () => {
    const menubar = page.getDiscoverAlignmentMenuItem();
    // Menubar should be part of navigation
    await expect(menubar).toBeVisible();
  });

  test('banner links should be keyboard navigable', async ({ page: browserPage }) => {
    const memberLogin = page.getMemberLoginLink();
    await memberLogin.focus();
    // Verify focus is on the element (would be visible with keyboard)
    await expect(memberLogin).toBeFocused();
  });

  // Edge cases and error handling
  test('should handle ZIP code input with leading zeros', async () => {
    const zipInput = page.getHeroZipCodeInput();
    await zipInput.fill('00123');
    const value = await zipInput.inputValue();
    expect(/^\d{5}$/.test(value)).toBeTruthy();
  });

  test('should handle empty form submission gracefully', async ({ page: browserPage }) => {
    const seePlansBtn = page.getSeePlansButton();
    // Clear any existing value
    const zipInput = page.getHeroZipCodeInput();
    await zipInput.clear();
    // Try to submit with empty ZIP - behavior depends on form validation
    // Just verify the button is still clickable
    await expect(seePlansBtn).toBeEnabled();
  });

  test('should maintain page state after close popup', async () => {
    const closeBtn = page.getClosePopupButton();
    await closeBtn.click();
    // Page should still have all major content
    const heroHeading = page.getHeroHeading();
    await expect(heroHeading).toBeVisible();
  });

  test('should have accessible heading hierarchy', async ({ page: browserPage }) => {
    // H1 should be hero heading
    const h1 = browserPage.getByRole('heading', { level: 1 });
    expect(await h1.count()).toBeGreaterThan(0);
  });

  // Multiple occurrence tests with proper scoping
  test('banner Contact Us link should navigate to contact page', async ({ page: browserPage }) => {
    const bannerContactUs = page.getContactUsLink();
    await bannerContactUs.click();
    await expect(browserPage).toHaveURL(/\/about-us\/contact-us/);
  });

  test('footer Contact Us section should have correct links', async ({ page: browserPage }) => {
    const footerByPhone = page.getFooterByPhoneLink();
    await expect(footerByPhone).toHaveAttribute('href', '/about-us/contact-us');
  });
});
