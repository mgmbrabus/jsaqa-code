const { clickElement, getText } = require("./lib/commands.js");

let page;

beforeEach(async () => {
  page = await browser.newPage();
  await page.setDefaultNavigationTimeout(0);
  await page.goto("https://qamid.tmweb.ru/client/index.php");
});

afterEach(async () => {
  await page.close();
});

describe("Cinema ticket booking tests", () => {
 test("Happy path 1: Book a standard seat", async () => {
    await clickElement(page, "nav.page-nav > a:nth-child(2)");
    await clickElement(page, ".movie-seances__time:not(.acceptin-button-disabled)");
    await page.waitForSelector(".buying-scheme__wrapper");
    await clickElement(
      page,
      ".buying-scheme__chair_standart:not(.buying-scheme__chair_taken)"
    );
    await clickElement(page, ".acceptin-button");
    await clickElement(page, ".acceptin-button");

    const actual = await getText(page, ".ticket__check-title");
    expect(actual).toContain("Электронный билет");
  }, 90000);

  test("Happy path 2: Book two standard seats", async () => {
    await clickElement(page, "nav.page-nav > a:nth-child(2)");
    await clickElement(page, ".movie-seances__time:not(.acceptin-button-disabled)");
    await page.waitForSelector(".buying-scheme__wrapper");

    const freeSeats = await page.$$(
      ".buying-scheme__chair_standart:not(.buying-scheme__chair_taken)"
    );
    await freeSeats[0].click();
    await freeSeats[1].click();

    await clickElement(page, ".acceptin-button");
    await clickElement(page, ".acceptin-button");

    const actual = await getText(page, ".ticket__check-title");
    expect(actual).toContain("Электронный билет");
  }, 60000);

  test("Sad path: Book button is disabled when selecting a taken seat", async () => {
    await clickElement(page, "nav.page-nav > a:nth-child(2)");
    await clickElement(page, ".movie-seances__time:not(.acceptin-button-disabled)");
    await page.waitForSelector(".buying-scheme__wrapper");

    const takenSeat = await page.$(".buying-scheme__chair_taken");
    if (takenSeat) {
      await takenSeat.click();
    }

    const isDisabled = await page.$eval(
      ".acceptin-button",
      (btn) => btn.disabled
    );
    expect(isDisabled).toBe(true);
  }, 60000);
});