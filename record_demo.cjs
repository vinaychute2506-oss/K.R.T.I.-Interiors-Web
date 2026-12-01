const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function smoothScrollTo(page, targetY, durationMs = 1500) {
  await page.evaluate(async ({ targetY, durationMs }) => {
    return new Promise((resolve) => {
      const startY = window.scrollY;
      const distance = targetY - startY;
      const startTime = performance.now();

      function step(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        // Ease in out cubic
        const ease = progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        window.scrollTo(0, startY + distance * ease);

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          resolve();
        }
      }
      requestAnimationFrame(step);
    });
  }, { targetY, durationMs });
  await page.waitForTimeout(durationMs + 300);
}

async function recordWalkthrough() {
  console.log('Launching browser for recording...');
  const browser = await chromium.launch({ headless: true });
  
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    recordVideo: {
      dir: './recordings',
      size: { width: 1280, height: 720 }
    }
  });

  const page = await context.newPage();
  
  console.log('Navigating to local demo site...');
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2500); // Let initial Framer Motion hero animations finish

  // 1. Scroll to About Section
  console.log('Scrolling to About section...');
  const aboutBox = await page.locator('#about').boundingBox();
  if (aboutBox) await smoothScrollTo(page, aboutBox.y - 70, 2000);
  await page.waitForTimeout(1500);

  // 2. Scroll to Services Section
  console.log('Scrolling to Services section...');
  const servicesBox = await page.locator('#services').boundingBox();
  if (servicesBox) await smoothScrollTo(page, servicesBox.y - 70, 2000);
  await page.waitForTimeout(1800);

  // 3. Scroll to Projects Section & demonstrate interactive filters
  console.log('Scrolling to Projects section and filtering...');
  const projectsBox = await page.locator('#projects').boundingBox();
  if (projectsBox) await smoothScrollTo(page, projectsBox.y - 70, 2000);
  await page.waitForTimeout(1000);

  // Click Residential filter
  await page.locator('button:has-text("Residential")').click();
  await page.waitForTimeout(1200);

  // Click Commercial filter
  await page.locator('button:has-text("Commercial")').click();
  await page.waitForTimeout(1200);

  // Click All filter back
  await page.locator('button:has-text("All")').click();
  await page.waitForTimeout(1200);

  // 4. Open Project Scope Modal for the first project
  console.log('Opening Project Scope Modal...');
  const firstProjectCard = page.locator('#projects [class*="card"]').first();
  await firstProjectCard.click();
  await page.waitForTimeout(2000);

  // Scroll inside modal slightly
  const modalContent = page.locator('[class*="modalContent"]');
  if (await modalContent.count() > 0) {
    await page.evaluate(() => {
      const modal = document.querySelector('[class*="modalContent"]');
      if (modal) modal.scrollBy({ top: 250, behavior: 'smooth' });
    });
    await page.waitForTimeout(1500);
    // Close modal
    const closeBtn = page.locator('[class*="closeBtn"], button:has-text("✕")');
    if (await closeBtn.count() > 0) {
      await closeBtn.first().click();
    } else {
      await page.keyboard.press('Escape');
    }
  }
  await page.waitForTimeout(1000);

  // 5. Scroll to Why Choose Us
  console.log('Scrolling to Why Choose Us section...');
  const whyBox = await page.locator('#why-us').boundingBox();
  if (whyBox) await smoothScrollTo(page, whyBox.y - 70, 2000);
  await page.waitForTimeout(1800);

  // 6. Scroll to Process
  console.log('Scrolling to Process section...');
  const processBox = await page.locator('#process').boundingBox();
  if (processBox) await smoothScrollTo(page, processBox.y - 70, 2000);
  await page.waitForTimeout(1800);

  // 7. Scroll to Testimonials
  console.log('Scrolling to Testimonials section...');
  const testBox = await page.locator('#testimonials').boundingBox();
  if (testBox) await smoothScrollTo(page, testBox.y - 70, 2000);
  await page.waitForTimeout(1800);

  // 8. Scroll to Contact Section & demonstrate form input
  console.log('Scrolling to Contact section...');
  const contactBox = await page.locator('#contact').boundingBox();
  if (contactBox) await smoothScrollTo(page, contactBox.y - 70, 2000);
  await page.waitForTimeout(1200);

  await page.fill('input[name="name"]', 'Rajesh Singhania');
  await page.waitForTimeout(400);
  await page.fill('input[name="email"]', 'rajesh.singhania@apex-holdings.com');
  await page.waitForTimeout(400);
  await page.fill('input[name="phone"]', '+91 98200 12345');
  await page.waitForTimeout(400);
  await page.fill('textarea[name="message"]', 'Inquiry regarding complete turnkey interior execution and architectural detailing for our new 5,500 sq. ft. duplex penthouse in Mumbai.');
  await page.waitForTimeout(1500);

  // 9. Scroll down to Footer
  console.log('Scrolling to Footer...');
  const maxScroll = await page.evaluate(() => document.body.scrollHeight || 6000);
  await smoothScrollTo(page, maxScroll, 2500);
  await page.waitForTimeout(2000);

  // 10. Scroll back up smoothly to top
  console.log('Returning to top...');
  await smoothScrollTo(page, 0, 2500);
  await page.waitForTimeout(1500);

  console.log('Closing context to finalize video...');
  await context.close();
  await browser.close();

  // Find recorded video file
  const recDir = path.join(__dirname, 'recordings');
  if (fs.existsSync(recDir)) {
    const files = fs.readdirSync(recDir)
      .filter(f => f.endsWith('.webm'))
      .map(f => ({ name: f, time: fs.statSync(path.join(recDir, f)).mtime.getTime() }))
      .sort((a, b) => b.time - a.time);

    if (files.length > 0) {
      const recordedFile = path.join(recDir, files[0].name);
      const finalDest = path.join('C:\\Users\\Takemichi\\.gemini\\antigravity\\brain\\518ce3e1-8a05-4b2f-8dd0-e562284540cd', 'KRTI_Interiors_Demo_Walkthrough.webm');
      fs.copyFileSync(recordedFile, finalDest);
      console.log(`Successfully recorded and saved video to: ${finalDest}`);
      return finalDest;
    }
  }
  console.error('Recording file not found.');
}

recordWalkthrough().catch(console.error);
