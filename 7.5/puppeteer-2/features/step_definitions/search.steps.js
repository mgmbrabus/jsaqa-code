const puppeteer = require("puppeteer");
const chai = require("chai");
const expect = chai.expect;
const {
  Given,
  When,
  Then,
  Before,
  After,
  setDefaultTimeout,
} = require("cucumber");
const { clickElement, getText } = require("../../lib/commands.js");

setDefaultTimeout(60000);

Before(async function () {
  const browser = await puppeteer.launch({
    headless: false,
    slowMo: 50,
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  });
  const page = await browser.newPage();
  this.browser = browser;
  this.page = page;
});

After(async function () {
  if (this.browser) {
    await this.browser.close();
  }
});

Given("user is on cinema page {string}", async function (url) {
  return await this.page.goto(url, {
    setTimeout: 20000,
  });
});

When(
  "user selects day {int} and first available seance",
  async function (dayIndex) {
    await clickElement(this.page, `nav.page-nav > a:nth-child(${dayIndex})`);
    await clickElement(
      this.page,
      ".movie-seances__time:not(.acceptin-button-disabled)"
    );
  }
);

When(
  "user selects a free standard seat and confirms booking",
  async function () {
    await this.page.waitForSelector(".buying-scheme__wrapper");
    await clickElement(
      this.page,
      ".buying-scheme__chair_standart:not(.buying-scheme__chair_taken)"
    );
    await clickElement(this.page, ".acceptin-button");
    await clickElement(this.page, ".acceptin-button");
  }
);

When(
  "user selects two free standard seats and confirms booking",
  async function () {
    await this.page.waitForSelector(".buying-scheme__wrapper");
    const freeSeats = await this.page.$$(
      ".buying-scheme__chair_standart:not(.buying-scheme__chair_taken)"
    );
    await freeSeats[0].click();
    await freeSeats[1].click();
    await clickElement(this.page, ".acceptin-button");
    await clickElement(this.page, ".acceptin-button");
  }
);

When("user tries to select a taken seat", async function () {
  await this.page.waitForSelector(".buying-scheme__wrapper");
  const takenSeat = await this.page.$(".buying-scheme__chair_taken");
  if (takenSeat) {
    await takenSeat.click();
  }
});

Then("user sees ticket title {string}", async function (expectedTitle) {
  const actual = await getText(this.page, ".ticket__check-title");
  expect(actual).contains(expectedTitle);
});

Then("book button remains disabled", async function () {
  const isDisabled = await this.page.$eval(
    ".acceptin-button",
    (btn) => btn.disabled
  );
  expect(isDisabled).to.be.true;
});