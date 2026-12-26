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
  await expect(page.locator('#contenido li')).toHaveCount(8)

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  )
  expect(overflow).toBeLessThanOrEqual(0)

  await page.getByRole('link', { name: 'Volver al inicio' }).click()
  await expect(page.locator('#proyectos')).toBeAttached()
  expect(errors).toEqual([])
})

test('al señalar un proyecto se centra en plano desde cualquier punto de la sala', async ({ page, isMobile }) => {
  test.skip(isMobile, 'En táctil las fichas están siempre visibles.')
  await expect(page.locator('#proyectos h3')).toHaveText([
    'MySound',
    'OBJECT',
    'Sneaker landing',
    'NutritionAgent',
  ])

  // Avance por la sala (en piezas) y pieza que se señala.
  for (const [position, index] of [[0, 0], [0.4, 1], [1, 2], [3, 3]]) {
    await page.mouse.move(2, 2)
    await page.locator('#proyectos ol').evaluate((node, at) => {
      const room = node.parentElement!.parentElement!
      const top = room.getBoundingClientRect().top + window.scrollY
      window.scrollTo({ top: top + ((room.offsetHeight - window.innerHeight) * at) / 3, behavior: 'instant' })
    }, position)

    const piece = page.locator('#proyectos li').nth(index)
    const details = piece.locator('a', { hasText: 'Ver repositorio' }).locator('../..')
    await expect(details).toHaveCSS('opacity', '0')
    await page.waitForTimeout(400)

    // La pieza flota sin parar: se mueve el ratón a su centro en vez de esperar a que se detenga.
    const image = piece.getByRole('img')
    const box = (await image.boundingBox())!
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
    await expect(details).toHaveCSS('opacity', '1')
    await expect
      .poll(async () => {
        const now = (await image.boundingBox())!
        return Math.abs(now.x + now.width / 2 - page.viewportSize()!.width / 2)
      })
      .toBeLessThan(3)
  }
})

test('el nombre más largo no pisa su descripción', async ({ page, isMobile }) => {
  test.skip(isMobile, 'En táctil la descripción va debajo del nombre.')
  for (const width of [1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 700 })
    await page.goto('/proyectos/')
    const piece = page.locator('#contenido li', { hasText: 'FechasVencimiento' })
    await piece.getByRole('link').first().focus()
    // Centrada y con hueco entre el nombre y el texto, medido en el mismo instante.
    await expect
      .poll(() =>
        piece.evaluate((node) => {
          const range = document.createRange()
          range.selectNodeContents(node.querySelector('h3')!)
          const image = node.querySelector('img')!.getBoundingClientRect()
          const text = node.querySelector('article > div')!.getBoundingClientRect()
          const centered = Math.abs(image.x + image.width / 2 - window.innerWidth / 2) < 3
          return centered && text.left - range.getBoundingClientRect().right > 12
        }),
      )
      .toBe(true)
  }
})

test('al señalar o tocar una tecnología aparecen al instante su nombre y su color', async ({ page, isMobile }) => {
  const group = page.getByRole('group', { name: 'Tecnologías' })
  await group.scrollIntoViewIfNeeded()
  const item = group.locator('[data-tech="a-typescript"]')
  const name = item.getByText('TypeScript', { exact: true })
  await expect(name).toHaveCSS('opacity', '0')

  const box = (await item.boundingBox())!
  const x = box.x + box.width / 2
  const y = box.y + box.height / 2
  if (isMobile) await page.touchscreen.tap(x, y)
  else await page.mouse.move(x, y)

  await expect(name).toHaveCSS('opacity', '1')
  await expect(item.locator('svg')).toHaveCSS('color', 'rgb(49, 120, 198)')
  // La cinta se detiene mientras está señalada.
  await page.waitForTimeout(300)
  const before = (await item.boundingBox())!.x
  await page.waitForTimeout(400)
  expect(Math.abs((await item.boundingBox())!.x - before)).toBeLessThan(1)
})

test('sin desbordamiento horizontal y, con movimiento reducido, cada tecnología una sola vez', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Los anchos se fijan en la propia prueba.')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    const extra = () => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    await expect.poll(extra).toBeLessThanOrEqual(0)

    const group = page.getByRole('group', { name: 'Tecnologías' })
    await expect(group.getByText('Python', { exact: true }).filter({ visible: true })).toHaveCount(1)
    const outside = await group.evaluate((node) => {
      const { right } = node.getBoundingClientRect()
      return [...node.querySelectorAll('[data-tech^="a-"]')].filter(
        (item) => item.getBoundingClientRect().right > right + 1,
      ).length
    })
    expect(outside).toBe(0)
  }
})

test('el teclado recorre las tecnologías y los proyectos', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Navegación con teclado en escritorio.')
  const group = page.getByRole('group', { name: 'Tecnologías' })
  await page.getByRole('button', { name: 'Pausar animación' }).click()
  await page.keyboard.press('Shift+Tab')
  await expect(group).toBeFocused()
  await expect(group.getByText('React', { exact: true }).first()).toHaveCSS('opacity', '1')
  const first = group.locator('[data-tech="a-python"]')
  const before = (await first.boundingBox())!.x
  await page.keyboard.press('ArrowRight')
  expect((await first.boundingBox())!.x).not.toBeCloseTo(before, 0)

  const links = page.locator('#proyectos li').nth(1).getByRole('link')
  await page.locator('#proyectos li').first().getByRole('link').last().focus()
  await page.keyboard.press('Tab')
  await expect(links.first()).toBeFocused()
  await expect(links.first()).toBeInViewport()
})

test('con movimiento reducido no hay sala y las fichas se leen', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.reload()
  await expect(page.getByRole('link', { name: /Ver demo/ }).first()).toBeAttached()
  await expect(page.locator('#proyectos nav')).toHaveCount(0)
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
