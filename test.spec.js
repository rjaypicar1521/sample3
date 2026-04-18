import { test, expect } from '@playwright/test';

test('page loads', async ({ page }) => {
  await page.goto('http://127.0.0.1:5174');
  const title = await page.title();
  console.log('Page title:', title);
  
  // Wait for content
  await page.waitForLoadState('networkidle');
  
  // Check if root div has content
  const rootContent = await page.locator('#root').innerHTML();
  console.log('Root content length:', rootContent.length);
  
  if (rootContent.length > 0) {
    console.log('Page loaded successfully!');
  } else {
    console.log('Page is empty!');
  }
});