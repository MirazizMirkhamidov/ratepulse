# RatePulse

See what your money is worth in another currency, and what your bank quietly keeps.

Most banks don't charge a visible fee to convert your money. They give you a worse exchange rate instead, and the difference is their cut. RatePulse shows you the fair rate, then lets you dial in a bank's markup to see exactly how much you lose.

![RatePulse screenshot](ratepulse_image.png)

**Live demo:** https://MirazizMirkhamidov.github.io/ratepulse/

## What it does

- Converts between 15 major currencies at the European Central Bank's daily reference rate.
- Shows what you'd actually receive after a bank markup of 0 to 5%, and how much that markup costs you.
- Charts any currency pair over 7 days, 30 days, 90 days or a year, with the highest rate, the lowest rate and the change over the period.
- Shows how much a pair's rate moves on a typical day.
- Lists what your amount is worth in six other major currencies, each with a small 30-day trend line.
- Shows when the rate was published and when the page last checked for a new one.

## The terms, in plain English

**Mid-market rate.** The midpoint between the price banks pay for a currency and the price they sell it for. It's the fairest rate, but no bank or exchange counter will give it to you.

**Reference rate.** A rate a central bank publishes once a day, close to the mid-market rate at that moment. RatePulse uses the European Central Bank's, published each working day around 16:00 Central European Time. **These are not live trading prices.** On weekends and holidays, the most recent working day's rate is shown.

**Markup.** How much worse than the mid-market rate your bank's rate is, as a percentage. A 2.5% markup on 1,000 USD converted to CAD costs you about 35 CAD.

**Daily volatility.** How much a rate typically moves from one working day to the next, measured as the standard deviation of the daily percentage changes. A higher number means a jumpier rate.

## Where the numbers come from

| Source | Used for | How often it updates |
|---|---|---|
| [European Central Bank](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html), through the open-source [Frankfurter API](https://frankfurter.dev) | Today's rates and all charts | Once each working day |
| [ExchangeRate-API](https://www.exchangerate-api.com), free tier | Today's rates, only if Frankfurter is down | Once a day |
| Your browser's storage | The last rates that loaded, if both are down | — |

The badge at the top of the page always names the source in use. If no source is available, RatePulse says so; it never shows estimated or placeholder numbers.

## Run it

You need nothing installed to run it. Download or clone the repository, then open `index.html` in your browser:

```bash
git clone https://github.com/YOUR-USERNAME/ratepulse.git
cd ratepulse
open index.html
```

(`open` is the macOS command; on Windows or Linux, double-click the file.)

## Change the design

The page is styled with [Tailwind CSS](https://tailwindcss.com). Tailwind reads the class names in `index.html` and builds `styles.css`, which contains only the styles the page uses. If you add or change classes, rebuild it:

```bash
npm install          # once, downloads Tailwind
npm run build:css    # rebuild styles.css
npm run watch:css    # or: rebuild automatically on every save
```

## Project layout

```text
index.html          the page and all of its JavaScript
styles.css          compiled styles (generated; don't edit by hand)
src/input.css       hand-written styles and Tailwind's entry point
tailwind.config.js  tells Tailwind which file to scan
package.json        the build commands
```

## Limits

- Rates update once a working day, so RatePulse is not suitable for trading.
- It covers 15 currencies, all published by the European Central Bank.
- The markup slider applies one percentage. Some banks also charge a fixed fee, which this doesn't model.

## What I learned

- How to updates rates relative to the source.
- How to cover different pair of currencies and structure their respective market overview.
- General API integration

## Disclaimer

Rates are for information only. They are not offers to buy or sell currency, and nothing here is financial advice.
