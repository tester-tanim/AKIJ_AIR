# ✈️ AKIJ Air – Playwright Test Automation

Automated end-to-end test suite for the [AKIJ Air](https://air.ibos.io/) web application, built with [Playwright](https://playwright.dev/).

---

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Tests](#running-the-tests)
- [Project Structure](#project-structure)
- [Test Overview](#test-overview)
- [Viewing Reports](#viewing-reports)
- [Configuration](#configuration)

---

## ✅ Prerequisites

Make sure you have the following installed on your machine before proceeding:

| Tool              | Version                           | Download                                            |
| ----------------- | --------------------------------- | --------------------------------------------------- |
| **Node.js**       | v18 or higher                     | [nodejs.org](https://nodejs.org/)                   |
| **npm**           | v9 or higher (comes with Node.js) | –                                                   |
| **Google Chrome** | Latest stable                     | [google.com/chrome](https://www.google.com/chrome/) |

> 💡 To verify your Node.js and npm versions, run:
>
> ```bash
> node -v
> npm -v
> ```

---

## 📦 Installation

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd AKIJ_AIR
```

### 2. Install Node.js Dependencies

```bash
npm install
```

### 3. Install Playwright Browsers

```bash
npx playwright install
```

> This downloads the required browser binaries (Chromium, Firefox, WebKit) used by Playwright.
> If you only need Chrome, you can run:
>
> ```bash
> npx playwright install chrome
> ```

---

## ▶️ Running the Tests

### Run All Tests

```bash
npx playwright test
```

### Run a Specific Test File

```bash
# One-way flight (DAC → CXB)
npx playwright test tests/ticket.spec.ts

# ✈️ Round-trip flight (DAC → IST) — 2 Adults + 1 Child, lowest price
npx playwright test tests/round_trip_dac_ist.spec.ts
```

### Run Tests in Headed Mode (Watch the browser)

```bash
npx playwright test --headed
```

> By default, the config already sets `headless: false`, so the browser will be visible when running tests.

### Run Tests in Debug Mode (Step-by-step)

```bash
npx playwright test --debug
```

### Run Tests with Playwright UI Mode (Interactive)

```bash
npx playwright test --ui
```

---

## 📁 Project Structure

```
AKIJ_AIR/
├── tests/
│   ├── ticket.spec.ts              # One-way flight: Dhaka → Cox's Bazar (CXB)
│   ├── ticket_return.spec.ts       # One-way with return date variant
│   └── round_trip_dac_ist.spec.ts  # ✈️ Round-trip: Dhaka → Istanbul (IST)
│                                   #    2 Adults + 1 Child | Mar 15 – Mar 23, 2026
│                                   #    Lowest-price auto-selection
├── playwright-report/               # Auto-generated HTML test reports
├── test-results/                    # Screenshots, traces, videos on failure
├── playwright.config.js             # Playwright configuration file
├── package.json                     # Project metadata & dependencies
├── find_date_locator.js             # Utility: date locator debugging
├── find_payment_locator.js          # Utility: payment locator debugging
├── find_payment_locator2.js         # Utility: extended payment locator debugging
├── find_search_button.js            # Utility: search button locator debugging
└── README.md                        # This file
```

---

## 🧪 Test Overview

### `tests/ticket.spec.ts` – One-Way Flight Ticket Booking (DAC → CXB)

This test covers the complete end-to-end flow of booking a one-way flight ticket on [air.ibos.io](https://air.ibos.io/):

| Step | Action                                             |
| ---- | -------------------------------------------------- |
| 1    | Navigate to the AKIJ Air website                   |
| 2    | Sign in with credentials                           |
| 3    | Select origin city (Dhaka)                         |
| 4    | Select destination (Cox's Bazar – CXB)             |
| 5    | Choose a departure date                            |
| 6    | Click **Search** and wait for results              |
| 7    | Select a flight using the **Select Flight** button |
| 8    | Fill in passenger details                          |
| 9    | Click **Save and Continue**                        |
| 10   | Confirm the booking review                         |
| 11   | Click **Pay Now**                                  |
| 12   | Choose **Amex/MFS/Internet Banking** payment       |
| 13   | Enter test card details                            |
| 14   | Complete OTP verification                          |
| 15   | Confirm successful payment                         |
| 16   | Logout from the account                            |

---

### `tests/round_trip_dac_ist.spec.ts` – ✈️ Round-Trip Flight (DAC → IST)

Automated round-trip booking from **Dhaka (DAC)** to **Istanbul (IST)** with lowest-price selection.

**Configuration:**

| Parameter   | Value                       |
| ----------- | --------------------------- |
| Trip Type   | Round-Trip                  |
| Origin      | Dhaka – DAC                 |
| Destination | Istanbul – IST              |
| Departure   | **March 15, 2026**          |
| Return      | **March 23, 2026** (7 days) |
| Passengers  | 2 Adults + 1 Child (age 8)  |
| Price Logic | Auto-selects lowest price   |
| Final Step  | Reaches payment page, stops |

**Test Flow:**

| Step | Action                                           |
| ---- | ------------------------------------------------ |
| 1    | Navigate to `air.ibos.io`                        |
| 2    | Login with `ishtiaque@ibos.io` / `Test123456@`   |
| 3    | Select **Round-Trip** mode                       |
| 4    | Set origin to **DAC** (Dhaka)                    |
| 5    | Set destination to **IST** (Istanbul)            |
| 6    | Set passengers: **2 Adults** + **1 Child**       |
| 7    | Set departure date to **March 15**               |
| 8    | Set return date to **March 23**                  |
| 9    | Click **Search**                                 |
| 10   | Auto-select **cheapest outbound** flight         |
| 11   | Auto-select **cheapest return** flight           |
| 12   | Fill passenger details (Adult 1, Adult 2, Child) |
| 13   | Click **Save and Continue**                      |
| 14   | Confirm booking review                           |
| 15   | Click **Pay Now** → reach payment page           |
| ✅   | **STOPS here — no actual payment is made**       |
| 📸   | Takes a screenshot: `payment-page-reached.png`   |

---

## 📊 Viewing Reports

After a test run, Playwright generates an **HTML report** automatically.

### Open the HTML Report

```bash
npx playwright show-report
```

> This opens an interactive report in your browser showing passed/failed tests, screenshots, and traces.

---

## ⚙️ Configuration

The Playwright configuration is defined in `playwright.config.js`. Key settings:

| Setting         | Value                 | Description                        |
| --------------- | --------------------- | ---------------------------------- |
| `testDir`       | `./tests`             | Folder where tests are located     |
| `timeout`       | `300000` ms (5 min)   | Max time per test                  |
| `actionTimeout` | `30000` ms (30 sec)   | Max time per action/interaction    |
| `headless`      | `false`               | Browser is visible during test run |
| `reporter`      | `html`                | Generates an HTML test report      |
| `retries`       | `0` (local), `2` (CI) | Number of retries on failure       |
| `browser`       | Google Chrome         | Runs tests in Chrome by default    |

---

## 🛠️ Troubleshooting

**Q: `npx playwright test` fails with "browser not found"**

```bash
npx playwright install
```

**Q: Test fails due to login timeout or element not found**

- Ensure you have a stable internet connection.
- The website `air.ibos.io` must be accessible.
- Check that your credentials in `ticket.spec.ts` are valid.

**Q: `npm install` fails**

- Make sure Node.js v18+ is installed.
- Try deleting `node_modules` and `package-lock.json`, then re-run `npm install`.

---

## 📜 License

This project is licensed under the **ISC License**.
