import { test, expect } from '@playwright/test';

// Configured base URL for the homepage
const BASE_URL = 'https://www.alignmenthealthplan.com';
const PROVIDER_SEARCH_URL = 'https://providersearch.alignmenthealthplan.com/';

// ============================================================================
// AREA 1: HOMEPAGE HERO, PRIMARY NAVIGATION, AND FOOTER LINKS (10 tests)
// ============================================================================

test.describe('Homepage Hero Section', () => {
  test('should display main heading "THESE ARE YOUR MOMENTS"', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page.getByRole('heading', { name: /THESE ARE YOUR MOMENTS/ })).toBeVisible();
  });

  test('should display hero paragraph with ZIP code entry message', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page.getByText(/Enter your ZIP code to explore plans/)).toBeVisible();
  });

  test('should display hero ZIP code textbox', async ({ page }) => {
    await page.goto(BASE_URL);
    const zipInput = page.getByRole('textbox', { name: 'Zip code*' });
    await expect(zipInput).toBeVisible();
  });

  test('should display hero "See Plans >" button', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page.getByRole('button', { name: /See Plans >/ })).toBeVisible();
  });

  test('should display hero image with alt text', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page.getByAltText(/Four seniors walking on a crosswalk/)).toBeVisible();
  });
});

test.describe('Primary Navigation Menu', () => {
  test('should display main menu items in navigation bar', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page.getByRole('menuitem', { name: /Discover Alignment/ })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: /Find Plans/ })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: /Find Care/ })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: /For Members/ })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: /For Providers/ })).toBeVisible();
  });

  test('should display "Enroll Now" link in header navigation', async ({ page }) => {
    await page.goto(BASE_URL);
    const enrollLink = page.getByRole('link', { name: /Enroll Now/ }).first();
    await expect(enrollLink).toBeVisible();
  });

  test('should navigate to home when clicking logo', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByRole('link', { name: /Alignment Health Plan/ }).first().click();
    await expect(page).toHaveURL(BASE_URL + '/');
  });

  test('should display top header login links', async ({ page }) => {
    await page.goto(BASE_URL);
    const banner = page.getByRole('banner');
    await expect(banner.getByRole('link', { name: /Member Login/ })).toBeVisible();
    await expect(banner.getByRole('link', { name: /Provider Login/ })).toBeVisible();
    await expect(banner.getByRole('link', { name: /For Agents/ })).toBeVisible();
    await expect(banner.getByRole('link', { name: /Contact Us/ })).toBeVisible();
  });
});

test.describe('Footer Links', () => {
  test('should display Find Plans footer section with links', async ({ page }) => {
    await page.goto(BASE_URL);
    const contentInfo = page.getByRole('contentinfo');
    await expect(contentInfo.getByRole('link', { name: /Shop Online/ })).toBeVisible();
    await expect(contentInfo.getByRole('link', { name: /Ways to Enroll/ })).toBeVisible();
    await expect(contentInfo.getByRole('link', { name: /Attend a Seminar/ })).toBeVisible();
    await expect(contentInfo.getByRole('link', { name: /Benefits Highlights/ })).toBeVisible();
  });

  test('should display Find Care footer section with links', async ({ page }) => {
    await page.goto(BASE_URL);
    const contentInfo = page.getByRole('contentinfo');
    await expect(contentInfo.getByRole('link', { name: /Doctor/ })).toBeVisible();
    await expect(contentInfo.getByRole('link', { name: /Drug/ })).toBeVisible();
    await expect(contentInfo.getByRole('link', { name: /Pharmacy/ })).toBeVisible();
    await expect(contentInfo.getByRole('link', { name: /Hospital/ })).toBeVisible();
  });

  test('should display For Members footer section', async ({ page }) => {
    await page.goto(BASE_URL);
    const contentInfo = page.getByRole('contentinfo');
    await expect(contentInfo.getByRole('link', { name: /Member Login/ })).toBeVisible();
    await expect(contentInfo.getByRole('link', { name: /Member Services/ })).toBeVisible();
  });

  test('should display copyright and legal notices in footer', async ({ page }) => {
    await page.goto(BASE_URL);
    const contentInfo = page.getByRole('contentinfo');
    await expect(contentInfo.getByText(/© 2026 Alignment Health Plan/)).toBeVisible();
    await expect(contentInfo.getByRole('link', { name: /Legal Notices/ })).toBeVisible();
    await expect(contentInfo.getByRole('link', { name: /Privacy Notices/ })).toBeVisible();
    await expect(contentInfo.getByRole('link', { name: /Terms of Use/ })).toBeVisible();
  });
});

// ============================================================================
// AREA 2: PLAN FINDER / PLAN COMPARISON CARDS (8 tests)
// ============================================================================

test.describe('Plan Comparison Cards Section', () => {
  test('should display plan comparison heading', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page.getByRole('heading', { name: /CHOOSE THE MEDICARE PLAN THAT SHOWS UP FOR YOUR MOMENTS/ })).toBeVisible();
  });

  test('should display Compare Plans card with link', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page.getByRole('link', { name: /Compare Plans >/ })).toBeVisible();
  });

  test('should display About Medicare card with link', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page.getByRole('link', { name: /About Medicare >/ })).toBeVisible();
  });

  test('should display Find Care card with link', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page.getByRole('link', { name: /Find Care >/ })).toBeVisible();
  });

  test('should display Find Medication card with link', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page.getByRole('link', { name: /Find Medication >/ })).toBeVisible();
  });

  test('should display plan benefits section heading', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page.getByRole('heading', { name: /SEE FOR YOURSELF WHAT YOU COULD GET/ })).toBeVisible();
  });

  test('should display benefit details with "$0" pricing', async ({ page }) => {
    await page.goto(BASE_URL);
    // Check for first $0 benefit (monthly premium)
    const benefits = await page.getByText('$ 0').all();
    expect(benefits.length).toBeGreaterThan(0);
  });

  test('should navigate to Find Plans when clicking Compare Plans card', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.getByRole('link', { name: /Compare Plans >/ }).click();
    await expect(page).toHaveURL(/find-a-plan/);
  });
});

// ============================================================================
// AREA 3: MEMBER LOGIN ENTRY POINT (5 tests)
// ============================================================================

test.describe('Member Login Entry Points', () => {
  test('should display Member Login link in top header', async ({ page }) => {
    await page.goto(BASE_URL);
    const banner = page.getByRole('banner');
    const memberLogin = banner.getByRole('link', { name: /Member Login/ });
    await expect(memberLogin).toBeVisible();
  });

  test('should have correct Member Login URL in header', async ({ page }) => {
    await page.goto(BASE_URL);
    const banner = page.getByRole('banner');
    const memberLogin = banner.getByRole('link', { name: /Member Login/ });
    await expect(memberLogin).toHaveAttribute('href', 'https://members.alignmenthealthplan.com');
  });

  test('should display Member Login in footer', async ({ page }) => {
    await page.goto(BASE_URL);
    const contentInfo = page.getByRole('contentinfo');
    const memberLogin = contentInfo.getByRole('link', { name: /Member Login/ });
    await expect(memberLogin).toBeVisible();
  });

  test('should have correct Member Login URL in footer', async ({ page }) => {
    await page.goto(BASE_URL);
    const contentInfo = page.getByRole('contentinfo');
    const memberLogin = contentInfo.getByRole('link', { name: /Member Login/ });
    await expect(memberLogin).toHaveAttribute('href', 'https://members.alignmenthealthplan.com/');
  });

  test('should display Provider Login as alternative entry point', async ({ page }) => {
    await page.goto(BASE_URL);
    const banner = page.getByRole('banner');
    const providerLogin = banner.getByRole('link', { name: /Provider Login/ });
    await expect(providerLogin).toBeVisible();
    await expect(providerLogin).toHaveAttribute('href', 'https://ava.alignmenthealth.com');
  });
});

// ============================================================================
// AREA 4: FIND-A-DOCTOR / PROVIDER SEARCH (10 tests)
// ============================================================================

test.describe('Provider Search Main Page', () => {
  test('should navigate to Provider Search page successfully', async ({ page }) => {
    await page.goto(PROVIDER_SEARCH_URL);
    await expect(page).toHaveURL(PROVIDER_SEARCH_URL);
  });

  test('should display Provider Search page title', async ({ page }) => {
    await page.goto(PROVIDER_SEARCH_URL);
    await expect(page).toHaveTitle(/Provider Search/);
  });

  test('should display guided search tab', async ({ page }) => {
    await page.goto(PROVIDER_SEARCH_URL);
    await expect(page.getByRole('tab', { name: /Guided Search/ })).toBeVisible();
  });

  test('should display quick search tab', async ({ page }) => {
    await page.goto(PROVIDER_SEARCH_URL);
    await expect(page.getByRole('tab', { name: /Quick Search/ })).toBeVisible();
  });

  test('should display provider type selection buttons', async ({ page }) => {
    await page.goto(PROVIDER_SEARCH_URL);
    await expect(page.getByRole('button', { name: /Doctors/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /Facilities/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /Dental/ })).toBeVisible();
    await expect(page.getByRole('button', { name: /Vision/ })).toBeVisible();
  });

  test('should display doctor type dropdown', async ({ page }) => {
    await page.goto(PROVIDER_SEARCH_URL);
    const doctorTypeCombo = page.getByRole('combobox', { name: /Primary Care Provider/i });
    await expect(doctorTypeCombo).toBeVisible();
  });

  test('should display coverage year dropdown', async ({ page }) => {
    await page.goto(PROVIDER_SEARCH_URL);
    const coverageYearCombo = page.getByRole('combobox', { name: /Select a year/ });
    await expect(coverageYearCombo).toBeVisible();
  });

  test('should display location search field for zip code or city', async ({ page }) => {
    await page.goto(PROVIDER_SEARCH_URL);
    const locationInput = page.getByRole('textbox', { name: /Search by zip code or location/ });
    await expect(locationInput).toBeVisible();
  });

  test('should allow entering location search text', async ({ page }) => {
    await page.goto(PROVIDER_SEARCH_URL);
    const locationInput = page.getByRole('textbox', { name: /Search by zip code or location/ });
    await locationInput.fill('90210');
    await expect(locationInput).toHaveValue('90210');
  });

  test('should display search provider button', async ({ page }) => {
    await page.goto(PROVIDER_SEARCH_URL);
    const searchBtn = page.getByRole('button', { name: /Search Provider/ });
    await expect(searchBtn).toBeVisible();
  });
});

test.describe('Provider Search from Main Site', () => {
  test('should have Find Care menu item with Provider Search link', async ({ page }) => {
    await page.goto(BASE_URL);
    const contentInfo = page.getByRole('contentinfo');
    const doctorLink = contentInfo.getByRole('link', { name: /Doctor/ });
    await expect(doctorLink).toHaveAttribute('href', 'https://providersearch.alignmenthealthplan.com/');
  });

  test('should navigate to Provider Search from homepage Find Care card', async ({ page }) => {
    await page.goto(BASE_URL);
    const findCareLink = page.getByRole('link', { name: /Find a provider that suits you/ });
    await expect(findCareLink).toHaveAttribute('href', 'https://providersearch.alignmenthealthplan.com/');
  });
});

// ============================================================================
// AREA 5: CONTACT US / HELP / FAQ (8 tests)
// ============================================================================

test.describe('Contact Us Page', () => {
  test('should navigate to Contact Us page', async ({ page }) => {
    await page.goto(`${BASE_URL}/about-us/contact-us`);
    await expect(page).toHaveURL(/about-us\/contact-us/);
  });

  test('should display Contact Us heading', async ({ page }) => {
    await page.goto(`${BASE_URL}/about-us/contact-us`);
    await expect(page.getByRole('heading', { name: /Contact Us/ })).toBeVisible();
  });

  test('should display contact help section heading', async ({ page }) => {
    await page.goto(`${BASE_URL}/about-us/contact-us`);
    await expect(page.getByRole('heading', { name: /Need help\? We're here and ready/ })).toBeVisible();
  });

  test('should display multiple contact category tabs', async ({ page }) => {
    await page.goto(`${BASE_URL}/about-us/contact-us`);
    await expect(page.getByRole('tab', { name: /ACCESS On-Demand Concierge/ })).toBeVisible();
    await expect(page.getByRole('tab', { name: /Member Services/ })).toBeVisible();
    await expect(page.getByRole('tab', { name: /Sales/ })).toBeVisible();
    await expect(page.getByRole('tab', { name: /Pharmacy Help Desk/ })).toBeVisible();
  });

  test('should display "Send Us a Message" section heading', async ({ page }) => {
    await page.goto(`${BASE_URL}/about-us/contact-us`);
    await expect(page.getByRole('heading', { name: /Send Us a Message/ })).toBeVisible();
  });

  test('should display link to I am a Member form', async ({ page }) => {
    await page.goto(`${BASE_URL}/about-us/contact-us`);
    await expect(page.getByRole('link', { name: /I am a Member >/ })).toBeVisible();
  });

  test('should display link to I am a Provider form', async ({ page }) => {
    await page.goto(`${BASE_URL}/about-us/contact-us`);
    await expect(page.getByRole('link', { name: /I am a Provider >/ })).toBeVisible();
  });

  test('should display link to I am a Broker form', async ({ page }) => {
    await page.goto(`${BASE_URL}/about-us/contact-us`);
    await expect(page.getByRole('link', { name: /I am a Broker >/ })).toBeVisible();
  });
});

test.describe('Contact Us Entry from Other Pages', () => {
  test('should have Contact Us link in top header', async ({ page }) => {
    await page.goto(BASE_URL);
    const banner = page.getByRole('banner');
    const contactLink = banner.getByRole('link', { name: /Contact Us/ });
    await expect(contactLink).toHaveAttribute('href', /contact-us/);
  });

  test('should navigate to Contact Us when clicking header link', async ({ page }) => {
    await page.goto(BASE_URL);
    const banner = page.getByRole('banner');
    await banner.getByRole('link', { name: /Contact Us/ }).click();
    await expect(page).toHaveURL(/contact-us/);
  });
});

// ============================================================================
// AREA 6: FORMS (ZIP CODE ENTRY, CONTACT FORMS) (9 tests)
// ============================================================================

test.describe('Homepage ZIP Code Form', () => {
  test('should display ZIP code textbox in hero section', async ({ page }) => {
    await page.goto(BASE_URL);
    const zipInput = page.getByRole('textbox', { name: /Zip code\*/ });
    await expect(zipInput).toBeVisible();
  });

  test('should allow entering ZIP code in hero section', async ({ page }) => {
    await page.goto(BASE_URL);
    const zipInput = page.getByRole('textbox', { name: /Zip code\*/ });
    await zipInput.fill('90210');
    await expect(zipInput).toHaveValue('90210');
  });

  test('should display See Plans button in hero section', async ({ page }) => {
    await page.goto(BASE_URL);
    const seeButton = page.getByRole('button', { name: /See Plans >/ });
    await expect(seeButton).toBeVisible();
  });

  test('should have placeholder text for ZIP code input', async ({ page }) => {
    await page.goto(BASE_URL);
    const zipInput = page.getByRole('textbox', { name: /Zip code\*/ });
    await expect(zipInput).toHaveAttribute('placeholder', 'ZIP Code (Required)');
  });
});

test.describe('Find a Plan - Contact Form', () => {
  test('should navigate to Find a Plan page', async ({ page }) => {
    await page.goto(`${BASE_URL}/find-a-plan`);
    await expect(page).toHaveURL(/find-a-plan/);
  });

  test('should display ZIP Code field in Find a Plan form', async ({ page }) => {
    await page.goto(`${BASE_URL}/find-a-plan`);
    const zipInput = page.getByRole('textbox', { name: /ZIP Code/ });
    await expect(zipInput).toBeVisible();
  });

  test('should display Get Started button in Find a Plan form', async ({ page }) => {
    await page.goto(`${BASE_URL}/find-a-plan`);
    const startBtn = page.getByRole('button', { name: /Get Started/ });
    await expect(startBtn).toBeVisible();
  });

  test('should display contact form heading on Find a Plan page', async ({ page }) => {
    await page.goto(`${BASE_URL}/find-a-plan`);
    await expect(page.getByRole('heading', { name: /Need Help\? Contact Us Today/ })).toBeVisible();
  });

  test('should display First Name field in contact form', async ({ page }) => {
    await page.goto(`${BASE_URL}/find-a-plan`);
    const firstNameInput = page.getByRole('textbox', { name: /First Name\:/ });
    await expect(firstNameInput).toBeVisible();
  });

  test('should display Last Name field in contact form', async ({ page }) => {
    await page.goto(`${BASE_URL}/find-a-plan`);
    const lastNameInput = page.getByRole('textbox', { name: /Last Name\:/ });
    await expect(lastNameInput).toBeVisible();
  });

  test('should display Email field in contact form', async ({ page }) => {
    await page.goto(`${BASE_URL}/find-a-plan`);
    const emailInput = page.getByRole('textbox', { name: /Email\:/ });
    await expect(emailInput).toBeVisible();
  });

  test('should allow filling out contact form fields', async ({ page }) => {
    await page.goto(`${BASE_URL}/find-a-plan`);
    
    const firstNameInput = page.getByRole('textbox', { name: /First Name\:/ });
    await firstNameInput.fill('John');
    await expect(firstNameInput).toHaveValue('John');
    
    const lastNameInput = page.getByRole('textbox', { name: /Last Name\:/ });
    await lastNameInput.fill('Doe');
    await expect(lastNameInput).toHaveValue('Doe');
    
    const emailInput = page.getByRole('textbox', { name: /Email\:/ });
    await emailInput.fill('john@example.com');
    await expect(emailInput).toHaveValue('john@example.com');
  });

  test('should display Phone Type dropdown in contact form', async ({ page }) => {
    await page.goto(`${BASE_URL}/find-a-plan`);
    const phoneTypeCombo = page.getByRole('combobox', { name: /Phone Type\:/ });
    await expect(phoneTypeCombo).toBeVisible();
  });

  test('should display Submit button in contact form', async ({ page }) => {
    await page.goto(`${BASE_URL}/find-a-plan`);
    const submitBtn = page.getByRole('button', { name: /Submit >/ });
    await expect(submitBtn).toBeVisible();
  });

  test('should display phone number field with label', async ({ page }) => {
    await page.goto(`${BASE_URL}/find-a-plan`);
    const phoneInput = page.getByRole('textbox', { name: /Phone Number\:/ });
    await expect(phoneInput).toBeVisible();
  });
});

// ============================================================================
// ADDITIONAL INTEGRATION & NAVIGATION TESTS (bonus coverage)
// ============================================================================

test.describe('Information Banner and Important Content', () => {
  test('should display member information banner on homepage', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page.getByText(/On 1\/1\/27, new Medicare health information sharing programs/)).toBeVisible();
  });

  test('should display link to health information choices in banner', async ({ page }) => {
    await page.goto(BASE_URL);
    const banner = page.getByRole('banner');
    const choicesLink = page.getByRole('link', { name: /Learn more and review your choices/ });
    await expect(choicesLink).toHaveAttribute('href', /health-information-sharing-choices/);
  });
});

test.describe('Page Titles and Metadata', () => {
  test('should have correct page title on homepage', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page).toHaveTitle(/Medicare Advantage Plans that Put You First/);
  });

  test('should have correct page title on Find a Plan page', async ({ page }) => {
    await page.goto(`${BASE_URL}/find-a-plan`);
    await expect(page).toHaveTitle(/Find a Plan/);
  });

  test('should have correct page title on Contact Us page', async ({ page }) => {
    await page.goto(`${BASE_URL}/about-us/contact-us`);
    await expect(page).toHaveTitle(/Contact Us/);
  });
});

test.describe('Navigation Consistency Across Pages', () => {
  test('should maintain header on all main pages', async ({ page }) => {
    // Test on homepage
    await page.goto(BASE_URL);
    await expect(page.getByRole('banner')).toBeVisible();
    
    // Test on Find a Plan
    await page.goto(`${BASE_URL}/find-a-plan`);
    await expect(page.getByRole('banner')).toBeVisible();
    
    // Test on Contact Us
    await page.goto(`${BASE_URL}/about-us/contact-us`);
    await expect(page.getByRole('banner')).toBeVisible();
  });

  test('should maintain footer on all main pages', async ({ page }) => {
    // Test on homepage
    await page.goto(BASE_URL);
    await expect(page.getByRole('contentinfo')).toBeVisible();
    
    // Test on Find a Plan
    await page.goto(`${BASE_URL}/find-a-plan`);
    await expect(page.getByRole('contentinfo')).toBeVisible();
    
    // Test on Contact Us
    await page.goto(`${BASE_URL}/about-us/contact-us`);
    await expect(page.getByRole('contentinfo')).toBeVisible();
  });
});

test.describe('Legal and Compliance Links', () => {
  test('should display Legal Notices link', async ({ page }) => {
    await page.goto(BASE_URL);
    const contentInfo = page.getByRole('contentinfo');
    await expect(contentInfo.getByRole('link', { name: /Legal Notices/ })).toBeVisible();
  });

  test('should display Nondiscrimination Policy link', async ({ page }) => {
    await page.goto(BASE_URL);
    const contentInfo = page.getByRole('contentinfo');
    await expect(contentInfo.getByRole('link', { name: /Nondiscrimination Policy/ })).toBeVisible();
  });

  test('should display Disaster Policy link', async ({ page }) => {
    await page.goto(BASE_URL);
    const contentInfo = page.getByRole('contentinfo');
    await expect(contentInfo.getByRole('link', { name: /Disaster Policy/ })).toBeVisible();
  });

  test('should display Interoperability link', async ({ page }) => {
    await page.goto(BASE_URL);
    const contentInfo = page.getByRole('contentinfo');
    await expect(contentInfo.getByRole('link', { name: /Interoperability/ })).toBeVisible();
  });
});

test.describe('Additional Plan Benefits Display', () => {
  test('should display benefit section with As low as $0 messaging', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page.getByText(/As low as/)).toBeVisible();
    await expect(page.getByText(/Monthly plan premium/)).toBeVisible();
  });

  test('should display copay benefits information', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page.getByText(/Copay for primary care visits/)).toBeVisible();
    await expect(page.getByText(/Copay for telehealth visits/)).toBeVisible();
  });

  test('should display additional coverage benefits', async ({ page }) => {
    await page.goto(BASE_URL);
    await expect(page.getByText(/Vision coverage/)).toBeVisible();
    await expect(page.getByText(/Gym membership/)).toBeVisible();
  });
});

test.describe('Support and Resources Links', () => {
  test('should display About Us link in footer', async ({ page }) => {
    await page.goto(BASE_URL);
    const contentInfo = page.getByRole('contentinfo');
    await expect(contentInfo.getByRole('link', { name: /Our Mission & Vision/ })).toBeVisible();
  });

  test('should display Newsroom link in footer', async ({ page }) => {
    await page.goto(BASE_URL);
    const contentInfo = page.getByRole('contentinfo');
    await expect(contentInfo.getByRole('link', { name: /Newsroom/ })).toBeVisible();
  });

  test('should display Career Opportunities link in footer', async ({ page }) => {
    await page.goto(BASE_URL);
    const contentInfo = page.getByRole('contentinfo');
    await expect(contentInfo.getByRole('link', { name: /Career Opportunities/ })).toBeVisible();
  });

  test('should display Provider Resources link in footer', async ({ page }) => {
    await page.goto(BASE_URL);
    const contentInfo = page.getByRole('contentinfo');
    await expect(contentInfo.getByRole('link', { name: /Provider Resources/ })).toBeVisible();
  });
});

test.describe('Find Care Section Navigation', () => {
  test('should display Transportation scheduling link', async ({ page }) => {
    await page.goto(BASE_URL);
    const contentInfo = page.getByRole('contentinfo');
    await expect(contentInfo.getByRole('link', { name: /Transportation/ })).toBeVisible();
  });

  test('should have correct URL for drug finder', async ({ page }) => {
    await page.goto(BASE_URL);
    const contentInfo = page.getByRole('contentinfo');
    const drugLink = contentInfo.getByRole('link', { name: /Drug/ });
    await expect(drugLink).toHaveAttribute('href', /find-a-drug/);
  });

  test('should have correct URL for care center finder', async ({ page }) => {
    await page.goto(BASE_URL);
    const contentInfo = page.getByRole('contentinfo');
    const careLink = contentInfo.getByRole('link', { name: /Care Center/ });
    await expect(careLink).toHaveAttribute('href', /find-a-care-center/);
  });
});
