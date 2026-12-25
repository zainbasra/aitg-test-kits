// Puppeteer is a browser library and has no test runner. This small helper starts a fresh browser
// for each test, prints PASS or FAIL with the time, and sets the exit code. No retries.
import puppeteer from 'puppeteer'

export const START_URL =
  `${process.env.BASE_URL ?? 'http://127.0.0.1:8080/bench/v1/shop/'}${process.env.START_PAGE}.html`

export async function runTest(name, test) {
  const browser = await puppeteer.launch({
    // Chrome does not start as root with its sandbox on (needed in the test container only).
    args: process.getuid?.() === 0 ? ['--no-sandbox'] : [],
    defaultViewport: { width: 1280, height: 720 },
  })
  const page = await browser.newPage()
  const start = Date.now()
  try {
    await test(page, browser)
    console.log(`PASS ${name} (${Date.now() - start} ms)`)
  } catch (error) {
    console.log(`FAIL ${name} (${Date.now() - start} ms)`)
    console.log(error)
    process.exitCode = 1
    if (process.env.SHOTS) {
      await page.screenshot({ path: `${process.env.SHOTS}/${name.replace(/\W+/g, '-')}.png` })
    }
  } finally {
    await browser.close()
  }
}
