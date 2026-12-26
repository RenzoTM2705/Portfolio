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

  await expect(page.locator('#proyectos li')).toHaveCount(6)
  await page.getByRole('link', { name: /Ver la galería de proyectos/ }).click()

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

test('al señalar un proyecto se centra en plano desde cualquier punto de la sala', async ({ page, isMobile }) => {
  test.skip(isMobile, 'En táctil las fichas están siempre visibles.')
  await page.goto('/proyectos/')
  await expect(page.locator('#contenido h3')).toHaveText([
    'MySound',
    'OBJECT',
    'Sneaker landing',
    'NutritionAgent',
    'The Evolution',
    'Lanza la moneda',
  ])

  // Avance por la sala (en piezas) y pieza que se señala.
  for (const [position, index] of [[0, 0], [0.4, 1], [1, 2], [3, 3]]) {
    await page.mouse.move(2, 2)
    await page.locator('#contenido ol').evaluate((node, at) => {
      const room = node.parentElement!.parentElement!
      const top = room.getBoundingClientRect().top + window.scrollY
      window.scrollTo({ top: top + ((room.offsetHeight - window.innerHeight) * at) / 5, behavior: 'instant' })
    }, position)

    const piece = page.locator('#contenido li').nth(index)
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
    const piece = page.locator('#contenido li', { hasText: 'Lanza la moneda' })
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

const consoleOf = (page: Page) => page.getByRole('group', { name: 'Consola de proyectos' })

test('la consola enciende sola el primer cartucho y cada uno carga su proyecto', async ({ page }) => {
  const device = consoleOf(page)
  const picks = device.getByRole('list', { name: 'Cartuchos' }).getByRole('button')
  await expect(device.getByRole('heading', { name: 'Elige un cartucho' })).toBeVisible()
  await expect(picks).toHaveCount(6)

  await device.getByRole('button', { name: 'Proyecto siguiente' }).scrollIntoViewIfNeeded()
  await device.locator('img[src*="retrato-consola"]').scrollIntoViewIfNeeded()
  await expect(device.getByRole('heading', { name: 'MySound' })).toBeVisible()

  for (let index = 0; index < 6; index += 1) {
    if (index > 0) await picks.nth(index).click()
    const name = (await picks.nth(index).innerText()).trim()
    await expect(picks.nth(index)).toHaveAttribute('aria-pressed', 'true')
    await expect(device.getByRole('heading')).toHaveText([name])
    await expect(device.getByRole('img', { name: `Captura de ${name}` })).toBeVisible()
    // A y B llevan a los mismos enlaces que la ficha; sin demo, A queda apagado.
    const demo = device.getByRole('link', { name: 'Ver demo' })
    const a = device.locator('a', { hasText: /^A$/ })
    if (await demo.count()) await expect(a).toHaveAttribute('href', (await demo.getAttribute('href'))!)
    else await expect(a).not.toHaveAttribute('href')
    const repo = await device.getByRole('link', { name: 'Ver repositorio' }).getAttribute('href')
    await expect(device.locator('a', { hasText: /^B$/ })).toHaveAttribute('href', repo!)
  }

  // Volver a pulsar el cartucho puesto lo saca.
  await picks.nth(5).click()
  await expect(device.getByRole('heading')).toHaveText(['Elige un cartucho'])
})

test('la cruceta y las flechas cambian de cartucho y dan la vuelta', async ({ page }) => {
  const device = consoleOf(page)
  const picks = device.getByRole('list', { name: 'Cartuchos' }).getByRole('button')
  await picks.first().click()
  await device.getByRole('button', { name: 'Proyecto anterior' }).click()
  await expect(device.getByRole('heading')).toHaveText(['Lanza la moneda'])
  await device.getByRole('button', { name: 'Proyecto siguiente' }).click()
  await expect(device.getByRole('heading')).toHaveText(['MySound'])

  // Con el cartucho todavía en vuelo, los mandos responden igual.
  await picks.nth(2).click()
  await device.getByRole('button', { name: 'Proyecto siguiente' }).click()
  await expect(device.getByRole('heading')).toHaveText(['NutritionAgent'])
  await picks.first().click()

  await picks.first().focus()
  await page.keyboard.press('ArrowRight')
  await expect(picks.nth(1)).toBeFocused()
  await expect(device.getByRole('heading')).toHaveText(['OBJECT'])
})

test('los nombres caben en los cartuchos y la ficha no mueve la página', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Los anchos se fijan en la propia prueba.')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const width of [320, 390, 768, 1024, 1280, 1920]) {
    await page.setViewportSize({ width, height: 800 })
    // Se abre de nuevo en cada ancho, como un visitante: al redimensionar, Chrome recalcula tarde las unidades vw.
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    const device = consoleOf(page)
    const cut = await device.locator('li button > span > span > span').evaluateAll((names) =>
      names.filter((name) => name.scrollWidth > name.clientWidth).map((name) => name.textContent),
    )
    expect(cut, `ancho ${width}`).toEqual([])
    const picks = device.getByRole('list', { name: 'Cartuchos' }).getByRole('button')
    const heights = new Set<number>()
    for (const index of [0, 3, 5]) {
      await picks.nth(index).evaluate((node: HTMLButtonElement) => {
        if (node.getAttribute('aria-pressed') !== 'true') node.click()
      })
      heights.add(await device.evaluate((node: HTMLElement) => node.offsetHeight))
    }
    expect(heights.size, `ancho ${width}`).toBe(1)
  }
})

test('el correo no se lee en la página', async ({ page }) => {
  expect(await page.locator('body').innerText()).not.toMatch(/[\w.]+@gmail/)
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

  await page.goto('/proyectos/')
  const links = page.locator('#contenido li').nth(1).getByRole('link')
  await page.locator('#contenido li').first().getByRole('link').last().focus()
  await page.keyboard.press('Tab')
  await expect(links.first()).toBeFocused()
  await expect(links.first()).toBeInViewport()
})

test('con movimiento reducido no hay sala y las fichas se leen', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/proyectos/')
  await expect(page.getByRole('link', { name: /Ver demo/ }).first()).toBeAttached()
  await expect(page.locator('#contenido nav')).toHaveCount(0)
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
