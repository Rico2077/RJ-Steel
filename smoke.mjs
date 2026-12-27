import {chromium} from 'playwright'
import {preview} from 'vite'
import assert from 'node:assert/strict'
const server=await preview({configFile:false,base:'/steel/',preview:{host:'127.0.0.1'}})
const browser=await chromium.launch({channel:'msedge'})
try{
const page=await browser.newPage()
page.setDefaultTimeout(4000)
const errors=[]
page.on('pageerror',e=>errors.push(e.message))
page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
for(const width of [1440,390,820,320]){
await page.setViewportSize({width,height:900})
await page.goto(server.resolvedUrls.local[0])
await page.waitForTimeout(800)
await page.screenshot({path:'node_modules/'+width+'.jpg'})
assert(await page.evaluate(()=>document.body.scrollWidth<=innerWidth))
await page.click('.hero .btn')
await page.click('.filters button:nth-child(2)')
assert.equal(await page.locator('.card').count(),1)
await page.click('.card')
await page.reload()
await page.click('button[aria-pressed=false]')
await page.click('main .btn')
assert.equal(await page.inputValue('select:last-of-type >> nth=1'),'oven')
await page.fill('input[name=fullname]','کاربر آزمایشی')
await page.fill('input[name=phone]','123')
await page.locator('select').first().selectOption({index:1})
await page.click('form button')
await page.getByText(/شماره تماس را/).waitFor()
await page.fill('input[name=phone]','۰۹۱۲۱۲۳۴۵۶۷')
await page.click('form button')
await page.getByText(/ثبت آزمایشی انجام/).waitFor()
console.log(width,'passed')
}
assert.deepEqual(errors,[])
}finally{await browser.close();server.httpServer.close()}
