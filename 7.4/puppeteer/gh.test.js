let page;

beforeEach(async () => {
  page = await browser.newPage();
});

afterEach(async () => {
  await page.close();
});

describe("Github page tests", () => {
  beforeEach(async () => {
    await page.goto("https://github.com/team");
  });

  test("The h1 header content'", async () => {
    const firstLink = await page.$("header div div a");
    await firstLink.click();
    await page.waitForSelector("h1");
    const title2 = await page.title();
    expect(title2).toContain("GitHub");
  }, 60000);

  test("The first link attribute", async () => {
    const actual = await page.$eval("a", (link) => link.getAttribute("href"));
    expect(actual).toEqual("#start-of-content");
  }, 60000);

  test("The page contains Sign in button", async () => {
    const btnSelector = "a[href*='signup']";
    await page.waitForSelector(btnSelector, {
      visible: true,
    });
    const actual = await page.$eval(btnSelector, (link) => link.textContent);
    expect(actual).toContain("Sign up");
  }, 60000);
});

test("GitHub Features page title", async () => {
  await page.goto("https://github.com/features");
  const title = await page.title();
  expect(title).toContain("Features");
}, 60000);

test("GitHub Enterprise page title", async () => {
  await page.goto("https://github.com/enterprise");
  const title = await page.title();
  expect(title).toContain("Enterprise");
}, 60000);

test("GitHub Pricing page title", async () => {
  await page.goto("https://github.com/pricing");
  const title = await page.title();
  expect(title).toContain("pricing");
}, 60000);