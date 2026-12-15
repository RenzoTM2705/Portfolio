import { expect, test, type Page } from '@playwright/test'

async function fillForm(page: Page) {
  await page.locator('#name').fill('Ana')
  await page.locator('#email').fill('ana@example.com')
  await page.locator('#message').fill('Hola, me gustaría hablar de un proyecto.')
}

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test('carga sin errores de consola, recursos rotos ni scroll horizontal', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`)
  })
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })

  await page.reload()
  await expect(page.getByRole('img', { name: 'Retrato de Renzo' })).toBeVisible()
  await page.locator('#contacto').scrollIntoViewIfNeeded()

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  )
  expect(overflow).toBeLessThanOrEqual(0)
  expect(errors).toEqual([])
})

test('la vista de proyectos lista todos y se llega desde inicio', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`)
  })

  await expect(page.locator('#proyectos li')).toHaveCount(4)
  await page.getByRole('link', { name: /Ver todos los proyectos/ }).click()

  await expect(page).toHaveURL(/\/proyectos\/$/)
  await expect(page).toHaveTitle('Proyectos — Renzo')
  await expect(page.getByRole('heading', { level: 1, name: /Proyectos/ })).toBeVisible()
  await expect(page.locator('#contenido li')).toHaveCount(6)

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  )
  expect(overflow).toBeLessThanOrEqual(0)

  await page.getByRole('link', { name: 'Volver al inicio' }).click()
  await expect(page.locator('#proyectos')).toBeAttached()
  expect(errors).toEqual([])
})

test('cambia a inglés y recuerda el idioma al recargar', async ({ page, isMobile }) => {
  if (isMobile) await page.getByRole('button', { name: 'Abrir menú' }).click()

  await page.getByRole('button', { name: 'English' }).first().click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')

  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('button', { name: 'Send message' })).toBeAttached()
})

test('valida el formulario y enfoca el primer campo con error', async ({ page }) => {
  await page.getByRole('button', { name: 'Enviar mensaje' }).click()

  await expect(page.getByText('Escribe tu nombre (mínimo 2 caracteres).')).toBeVisible()
  await expect(page.locator('#name')).toBeFocused()
  await expect(page.locator('#name')).toHaveAttribute('aria-invalid', 'true')
})

test('envía el formulario y muestra el éxito solo si el backend confirma', async ({ page }) => {
  let payload: unknown
  await page.route('**/api/contact', async (route) => {
    payload = route.request().postDataJSON()
    await route.fulfill({ status: 200, json: { ok: true } })
  })

  await fillForm(page)
  await page.getByRole('button', { name: 'Enviar mensaje' }).click()

  await expect(page.getByText('Mensaje enviado. Gracias por escribir.')).toBeVisible()
  expect(payload).toMatchObject({ name: 'Ana', email: 'ana@example.com', contact_hp: '' })
  await expect(page.locator('#name')).toHaveValue('')
})

test('avisa cuando el backend limita los intentos', async ({ page }) => {
  await page.route('**/api/contact', (route) =>
    route.fulfill({ status: 429, json: { ok: false, error: 'rate-limit' } }),
  )

  await fillForm(page)
  await page.getByRole('button', { name: 'Enviar mensaje' }).click()

  await expect(
    page.getByText('Demasiados intentos seguidos. Espera unos minutos y vuelve a intentarlo.'),
  ).toBeVisible()
  await expect(page.locator('#name')).toHaveValue('Ana')
})
