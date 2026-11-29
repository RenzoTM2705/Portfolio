const { chromium } = require('@playwright/test')
const fs = require('fs')

const VIEWPORTS = [
  { name: 'hero-1920', width: 1920, height: 1080 },
  { name: 'hero-1440', width: 1440, height: 900 },
  { name: 'hero-1024', width: 1024, height: 768 },
  { name: 'hero-768', width: 768, height: 1024 },
  { name: 'hero-390', width: 390, height: 844 },
  { name: 'hero-320', width: 320, height: 700 },
]

;(async () => {
  fs.mkdirSync('tmp-shots', { recursive: true })
  const browser = await chromium.launch()
  const report = []

  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1,
    })
    const page = await context.newPage()
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text())
    })

    await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' })
    await page.waitForTimeout(1400)

    const metrics = await page.evaluate(() => {
      const stage = document.querySelector('section#inicio [class*="stage"]')
      const word = document.querySelector('section#inicio [class*="wordFill"]')
      const img = document.querySelector('section#inicio img')
      const hero = document.querySelector('section#inicio')
      const rect = (el) => {
        if (!el) return null
        const r = el.getBoundingClientRect()
        return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }
      }
      return {
        hero: rect(hero),
        stage: rect(stage),
        word: rect(word),
        img: rect(img),
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        scrollY: window.scrollY,
      }
    })

    await page.screenshot({ path: `tmp-shots/${vp.name}.png` })

    // About section
    await page.evaluate(() => document.getElementById('sobre-mi').scrollIntoView({ behavior: 'instant' }))
    await page.waitForTimeout(1200)
    await page.screenshot({ path: `tmp-shots/about-${vp.width}.png` })

    report.push({ ...vp, metrics, errors })
    await context.close()
  }

  // Desktop extras: marquee hover, contact, footer, nav
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await context.newPage()
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(1200)

  const marquee = page.locator('[class*="marquee"]').first()
  await marquee.scrollIntoViewIfNeeded()
  await page.waitForTimeout(900)
  await marquee.locator('[class*="item"]').nth(2).hover()
  await page.waitForTimeout(500)
  await page.screenshot({ path: 'tmp-shots/marquee-hover.png' })

  await page.evaluate(() => document.getElementById('contacto').scrollIntoView({ behavior: 'instant' }))
  await page.waitForTimeout(1200)
  await page.screenshot({ path: 'tmp-shots/contact.png' })

  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
  await page.waitForTimeout(900)
  await page.screenshot({ path: 'tmp-shots/footer.png' })

  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await page.waitForTimeout(600)
  await page.locator('nav').first().screenshot({ path: 'tmp-shots/nav.png' })

  await context.close()

  // Mobile menu
  const mctx = await browser.newContext({ viewport: { width: 390, height: 844 } })
  const mp = await mctx.newPage()
  await mp.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' })
  await mp.getByRole('button', { name: /abrir menú/i }).click()
  await mp.waitForTimeout(500)
  await mp.screenshot({ path: 'tmp-shots/menu.png' })
  await mctx.close()

  console.log(JSON.stringify(report, null, 2))
  await browser.close()
})()
