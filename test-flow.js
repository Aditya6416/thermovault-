const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const ARTIFACTS_DIR = 'C:\\Users\\prkel\\.gemini\\antigravity-ide\\brain\\1fc70f47-d454-4945-8b6f-f95cee4e933e';
const BASE_URL = 'http://localhost:3000';

async function run() {
  console.log('Launching browser...');
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 }
  });
  context.setDefaultNavigationTimeout(60000);
  context.setDefaultTimeout(60000);
  const page = await context.newPage();

  // Helper to take a screenshot and save to artifacts directory
  async function takeScreenshot(name) {
    const filePath = path.join(ARTIFACTS_DIR, name);
    await page.screenshot({ path: filePath, fullPage: true });
    console.log(`Saved screenshot: ${filePath}`);
    // Wait a brief moment to ensure write finishes
    await new Promise(r => setTimeout(r, 500));
  }

  try {
    // -------------------------------------------------------------
    // 1. GOTO LOGIN PAGE
    // -------------------------------------------------------------
    console.log('Navigating to admin login...');
    await page.goto(`${BASE_URL}/thermo-admin`);
    await page.waitForTimeout(2000); // Allow animation to settle
    await takeScreenshot('01_login_page.png');

    // Fill passcode and submit
    console.log('Logging in...');
    await page.fill('input[type="password"]', 'admin123');
    await page.click('button[type="submit"]');
    
    // Wait for the main page to load
    await page.waitForSelector('text=Overview & Stats');
    await page.waitForTimeout(3000); // Wait for dashboard stats to fetch and render
    await takeScreenshot('02_admin_dashboard.png');

    // -------------------------------------------------------------
    // 2. TEST PAGES COPY UPDATE (ABOUT PAGE)
    // -------------------------------------------------------------
    console.log('Navigating to Pages configuration...');
    await page.click('button:has-text("Static Copy & Jobs")');
    await page.waitForTimeout(1000);

    // Edit about page hero description
    console.log('Modifying About page copy...');
    const originalText = await page.inputValue('textarea >> nth=0'); // Wait, let's see which textareas are there.
    // In our earlier view of the code:
    // Pages -> About tab has a form with:
    // hero_title (input type=text), hero_subtitle (input type=text), and hero_description (let's check if it is input or textarea)
    // Let's check lines 1957-1980: 
    // 1961: <label ...>Hero Title</label>
    // 1962: <input type="text" value={pages.about.hero_title} ... />
    // 1974: <label ...>Hero Subtitle</label>
    // 1975: <input type="text" value={pages.about.hero_subtitle} ... />
    // Let's see: where is hero_description? It is likely a textarea. Let's look at it.
    // To be safe, let's select by label: we can find the element by placeholder or by ordering.
    // Let's use page.locator('input[type="text"]').first() for title or input that follows the label.
    // Better yet: we can target by looking at the label text:
    const heroTitleLocator = page.locator('label:has-text("Hero Title") + input, label:has-text("Hero Title") ~ input').first();
    await heroTitleLocator.fill('About ThermoVault Systems [TEST-EDIT]');
    
    const heroDescLocator = page.locator('label:has-text("Hero Description") + textarea, label:has-text("Hero Description") ~ textarea, label:has-text("Hero Description") ~ input').first();
    // Let's fill the description too if it exists.
    if (await heroDescLocator.count() > 0) {
      await heroDescLocator.fill('ThermoVault Systems is a leading cold chain engineering company specializing in the design, supply, installation and maintenance of advanced cold storage. [TEST-EDIT]');
    }

    await takeScreenshot('03_admin_edit_about.png');

    // Click "Save About Us Page Content"
    console.log('Saving About page content...');
    await page.click('button:has-text("Save About Us Page Content")');
    await page.waitForTimeout(2000); // Wait for API response and toast

    // Verify on public about page
    console.log('Navigating to public about page to verify updates...');
    const aboutPage = await context.newPage();
    await aboutPage.goto(`${BASE_URL}/about`);
    await aboutPage.waitForTimeout(2000);
    // Let's take screenshot of the public About page
    await aboutPage.screenshot({ path: path.join(ARTIFACTS_DIR, '04_live_about_page.png'), fullPage: true });
    console.log('Saved live about page screenshot.');
    await aboutPage.close();

    // -------------------------------------------------------------
    // 3. TEST PROJECT TRACKER FUNCTIONALITY
    // -------------------------------------------------------------
    console.log('Navigating to Public Project Tracker configuration...');
    await page.click('button:has-text("Public Project Tracker")');
    await page.waitForTimeout(2000);

    // Click "Add Project" button
    console.log('Creating new tracker project...');
    // Handle the browser prompt dialog
    page.once('dialog', async dialog => {
      console.log(`Prompt dialog appeared: "${dialog.message()}"`);
      await dialog.accept('Automated Test Project 999');
    });
    await page.click('button:has-text("Add Project")');
    await page.waitForTimeout(1500);

    // Now fill client details for the newly selected project
    console.log('Entering project details...');
    await page.fill('input[placeholder="e.g. Omkar Naikade"]', 'Automated Test Client');
    await page.fill('input[placeholder="client@example.com"]', 'info@thermovaultsystems.com');

    // Edit the details of Phase 2 milestone:
    // In page.tsx, we have inputs for Milestone Phase 1, Phase 2, etc.
    // Let's locate the Phase Title input for Milestone Phase 2 (index 1)
    const phase2TitleLocator = page.locator('div:has-text("Milestone Phase 2") ~ div input').first();
    await phase2TitleLocator.fill('Site Assessment & Design [UPDATED-MILESTONE]');

    const phase2DescLocator = page.locator('div:has-text("Milestone Phase 2") ~ div textarea').first();
    await phase2DescLocator.fill('CAD layout drafting and 120mm PUF panel thickness specifications map. [TEST-TRACKER]');

    // Change status of Phase 2 to "current"
    const phase2StatusLocator = page.locator('div:has-text("Milestone Phase 2") ~ div select').first();
    await phase2StatusLocator.selectOption('current');

    await takeScreenshot('05_admin_add_tracker.png');

    // Save project tracker progress
    console.log('Saving project tracker...');
    await page.click('button:has-text("Save Project Tracker Progress")');
    await page.waitForTimeout(3000); // Allow time for DB update

    // Go to public project tracker page
    console.log('Checking live Project Tracker on website...');
    const trackerPage = await context.newPage();
    await trackerPage.goto(`${BASE_URL}/dashboard`);
    await trackerPage.waitForTimeout(3000);

    // Switch to Project Tracker tab if not selected
    console.log('Selecting project tracker tab...');
    await trackerPage.click('button:has-text("Project Tracker")');
    await trackerPage.waitForTimeout(5000);

    // If there is a dropdown select, select the new project
    const selectDropdown = trackerPage.locator('select');
    await selectDropdown.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
    if (await selectDropdown.count() > 0) {
      await selectDropdown.selectOption({ label: 'Automated Test Project 999' });
      await trackerPage.waitForTimeout(2000);
    }

    await trackerPage.screenshot({ path: path.join(ARTIFACTS_DIR, '06_live_tracker_updated.png'), fullPage: true });
    console.log('Saved live tracker page screenshot.');
    await trackerPage.close();

    // -------------------------------------------------------------
    // 4. TEST LEAD CAPTURE & INQUIRIES GOTO CONTACT PAGE
    // -------------------------------------------------------------
    console.log('Submitting a contact inquiry on public page...');
    const contactPage = await context.newPage();
    await contactPage.goto(`${BASE_URL}/contact`);
    await contactPage.waitForTimeout(2000);

    // Fill in contact form details
    await contactPage.fill('input[placeholder="e.g. Kuldeep"]', 'Playwright Test User');
    await contactPage.fill('input[placeholder="e.g. +91 80550 10620"]', '9999999999');
    await contactPage.fill('input[placeholder="e.g. info@thermovaultsystems.com"]', 'playwrighttest@gmail.com');
    
    // Choose product
    const productSelect = contactPage.locator('select >> nth=0');
    if (await productSelect.count() > 0) {
      await productSelect.selectOption({ index: 1 });
    }

    // Requirements
    const reqTextarea = contactPage.locator('textarea');
    if (await reqTextarea.count() > 0) {
      await reqTextarea.fill('This is an automated test inquiry verifying database capture flow. [TEST-INQUIRY]');
    }

    await contactPage.screenshot({ path: path.join(ARTIFACTS_DIR, '07_live_contact_form.png'), fullPage: true });

    // Submit form (it will try to send email and write back to DB)
    console.log('Submitting contact form...');
    // We click the submit button.
    const submitBtn = contactPage.locator('button[type="submit"]');
    await submitBtn.click();
    
    // Wait for response - email sending could fail/succeed. Let's wait up to 10 seconds.
    console.log('Waiting for form submission processing...');
    await contactPage.waitForTimeout(10000);
    await contactPage.close();

    // Go to Leads Database tab in Admin Panel
    console.log('Checking Leads Database in admin panel...');
    await page.reload();
    await page.waitForSelector('text=Overview & Stats');
    await page.click('button:has-text("Leads Database")');
    await page.waitForTimeout(3000);
    await takeScreenshot('08_admin_leads_table.png');

    // -------------------------------------------------------------
    // 5. TEST BLOG CREATION IN ADMIN
    // -------------------------------------------------------------
    console.log('Navigating to Blogs tab...');
    await page.click('button:has-text("Manage Blogs")');
    await page.waitForTimeout(1000);

    // Add blog post
    console.log('Opening Add Blog Post modal...');
    await page.click('button:has-text("Add Blog Post")');
    await page.waitForTimeout(1000);

    // Fill in blog details
    console.log('Filling blog post details...');
    await page.fill('input[placeholder*="Thermodynamics Guide"]', 'Automated Testing of Cold Storage Rooms');
    await page.fill('input[placeholder*="thermodynamics-guide"]', 'automated-testing-of-cold-storage-rooms');
    await page.fill('input[placeholder*="cold room design"]', 'cold room testing');
    await page.fill('input[placeholder*="Technical Guide"]', 'Automated Test Guide');
    
    // Section 1
    await page.fill('label:has-text("Section 1 Title") + input, label:has-text("Section 1 Title") ~ input', 'Importance of Automated Integration Testing');
    await page.fill('label:has-text("Section 1 Content Body") + textarea, label:has-text("Section 1 Content Body") ~ textarea', 'Automated testing allows us to quickly verify that user interactions, forms, and database integrations work as intended.');

    // Section 2
    await page.fill('label:has-text("Section 2 Title") + input, label:has-text("Section 2 Title") ~ input', 'Verification Outcomes');
    await page.fill('label:has-text("Section 2 Content Body") + textarea, label:has-text("Section 2 Content Body") ~ textarea', 'We verify content updates, lead captures, project tracking adjustments, and report generation in real-time.');

    await takeScreenshot('09_admin_add_blog.png');

    // Save Blog
    console.log('Saving blog post...');
    await page.click('button:has-text("Save Post")');
    await page.waitForTimeout(5000);

    // Go to public blogs listing
    console.log('Checking public blog page...');
    const blogPage = await context.newPage();
    await blogPage.goto(`${BASE_URL}/blog`);
    await blogPage.waitForTimeout(2000);
    await blogPage.screenshot({ path: path.join(ARTIFACTS_DIR, '10_live_blog_list.png'), fullPage: true });
    console.log('Saved live blog page screenshot.');
    await blogPage.close();

    console.log('All tests completed successfully.');
  } catch (error) {
    console.error('Test execution failed:', error);
  } finally {
    await browser.close();
  }
}

run();
