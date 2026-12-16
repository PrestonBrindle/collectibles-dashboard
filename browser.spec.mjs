import {test,expect} from '@playwright/test';
const url=process.env.DEMO_URL||'http://127.0.0.1:8000/';
test('project creation, persistence, filtering and editing',async ({page})=>{
 await page.goto(url); await expect(page.locator('#count')).toHaveText('3');
 await page.getByLabel('Project name').fill('Browser test project');
 await page.getByLabel('Budgeted hours').fill('10');
 await page.getByLabel('Quoted fee ($)').fill('1000');
 await page.getByLabel('Labor cost/hr ($)').fill('50');
 await page.getByRole('button',{name:'Add project',exact:true}).click();
 await expect(page.locator('#count')).toHaveText('4');
 await expect(page.locator('#hours')).toHaveText('58');
 await expect(page.locator('#margin')).toHaveText('$3,130.00');
 await page.reload(); await expect(page.locator('#count')).toHaveText('4');
 await page.getByLabel('Search').fill('Browser test project');
 await expect(page.locator('#rows tr')).toHaveCount(1);
 await page.getByRole('button',{name:'Edit Browser test project'}).click();
 await page.getByLabel('Stage',{exact:true}).first().selectOption('Complete');
 await page.getByRole('button',{name:'Save changes'}).click();
 await expect(page.locator('#active')).toHaveText('3 active');
 page.once('dialog',d=>d.accept());
 await page.getByRole('button',{name:'Remove Browser test project'}).click();
 await expect(page.locator('#count')).toHaveText('3');
});
test('mobile viewport has no document overflow or page errors',async ({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.setViewportSize({width:320,height:800});await page.goto(url);await expect(page.locator('h1')).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1)).toBe(true);expect(errors).toEqual([]);
});
