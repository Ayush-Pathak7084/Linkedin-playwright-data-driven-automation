# Data-Driven LinkedIn Automation Framework

An **end-to-end Playwright + TypeScript** framework that automates:

- Posting to **LinkedIn personal feed** and **groups**
- Performing **job-search filtering** with the _Easy Apply_ filter

All automation is **data-driven** from a single Excel workbook (`USStaffing.xlsx`).  
The framework logs in once, saves the authenticated session, and reuses it for every subsequent test run.

---

## ✨ Core Features

- **Session Persistence**  
  `linkedInLogin.spec.ts` handles login and saves the authenticated session to `auth.json`.  
  Subsequent test runs reuse this session and skip the login step using the `test.beforeEach` hook.

- **Data-Driven Execution (Excel)**  
  Post content, group names, job search criteria, and file paths are pulled from **`support/USStaffing.xlsx`** via `support/utilities.ts`.

- **Individual Posts**  
  Automates posting candidate details, images, and resume documents to your **main feed** (`createPostPage.spec.ts`).

- **Group Posts**  
  Searches, navigates, and posts to multiple LinkedIn groups listed in the Excel sheet (`createGroupPostPage.spec.ts`).

- **Job Filtering**  
  Searches and filters for jobs based on location and title using the **Easy Apply** filter (`easyApplyPage.spec.ts`).

- **POM Structure**  
  Built on a robust **Page Object Model (POM)** for maximum maintainability and readability.

---

## 📂 Project Structure

```

linkedin-automation/
├─ tests/
│  ├─ linkedInLogin.spec.ts       # One-time login & auth.json creator
│  ├─ createPostPage.spec.ts      # Automates posts to the personal feed
│  ├─ createGroupPostPage.spec.ts # Automates posting to multiple groups
│  └─ easyApplyPage.spec.ts       # Automates job search and Easy-Apply filter
├─ pages/
│  ├─ base.ts                     # Base Page class (common helpers)
│  ├─ linkedInLoginPage.ts        # Locators/methods for the login page
│  ├─ createPostPage.ts           # Locators/methods for the feed post modal
│  ├─ createGroupPostPage.ts      # Locators/methods for group navigation & posting
│  ├─ easyApplyPage.ts            # Locators/methods for job search & filters
│  └─ application.ts              # Application Manager (initializes all pages)
├─ support/
│  ├─ USStaffing.xlsx             # 🌟 All dynamic data (Candidates, Groups, Filters)
│  ├─ data.ts                     # Reads credentials/URLs from .env
│  └─ utilities.ts                # ExcelUtils: Reads and parses Excel sheets
├─ .env                           # 🔒 Your credentials file (Local ONLY)
├─ playwright.config.ts           # Playwright configuration
└─ package.json / tsconfig.json

```

---

## 🔑 Data & Configuration

### 1️⃣ Environment Variables (`.env`)

Create a local `.env` file (never commit to Git) and add:

```

USERNAME=[your_linkedIn_email@example.com](mailto:your_linkedIn_email@example.com)
PASSWORD=YourSecurePassword123
BASE_URL=[https://www.linkedin.com/login/in](https://www.linkedin.com/login/in)
FEED_URL=[https://www.linkedin.com/feed/](https://www.linkedin.com/feed/)

# Optional: HEADLESS=false  # to watch the browser execution

```

### 2️⃣ Excel Workbook (`support/USStaffing.xlsx`)

This is the **single source of truth** for all test data.

#### Sheet: **Candidates** (Individual & Group Posting)

| Column               | Required | Description                                          |
| -------------------- | -------- | ---------------------------------------------------- |
| CandidateName        | Yes      | Internal label for the candidate                     |
| Title                | Yes      | Used as part of the post content/header              |
| Text                 | Yes      | Used as part of the post content/header              |
| HashtagsWithWritings | Yes      | Full caption/description (including hashtags)        |
| ResumeLocation       | Yes      | **Absolute path** to the resume (.docx / .pdf)       |
| ImageLocation        | Yes      | **Absolute path** to the image/graphic (.jpg / .png) |

> **Note:** `ResumeLocation` and `ImageLocation` must be **absolute paths**  
> e.g. `C:\Users\YourName\Documents\LinkedIn\image.jpg`

#### Sheet: **Groups** (Group Posting)

| Column     | Required | Description                                 |
| ---------- | -------- | ------------------------------------------- |
| GroupNames | Yes      | Exact name of the LinkedIn Group to post to |

#### Sheet: **Filters** (Job Searching)

| Column   | Required | Description                             |
| -------- | -------- | --------------------------------------- |
| jobTitle | Yes      | Job title to search for (e.g., "SDET")  |
| State    | Yes      | Location filter (e.g., "United States") |

---

## 🛠️ Setup

Clone the repository:

```bash
git clone <your-repo-url>
cd linkedin-automation
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

Configure & update:

1. Create and populate the `.env` file with your LinkedIn credentials.
2. Update all three data sheets in `support/USStaffing.xlsx` with the latest content and **absolute file paths**.

---

## ▶️ Running the Automation

Use Playwright’s CLI:

### 1. One-Time Login & Session Creation

If `auth.json` is missing, this test logs in and saves the session.

```bash
npx playwright test tests/linkedInLogin.spec.ts --headed
```

### 2. Post to Personal Feed

Posts candidate data from the **Candidates** sheet to your main feed.

```bash
npx playwright test tests/createPostPage.spec.ts --headed
```

### 3. Post to Multiple Groups

Loops through all groups in the **Groups** sheet and posts candidate content.

```bash
npx playwright test tests/createGroupPostPage.spec.ts --headed
```

### 4. Job Search & Easy Apply Filter

Searches based on the **Filters** sheet.

```bash
npx playwright test tests/easyApplyPage.spec.ts --headed
```

---

## 💡 Tips

- Use the `--headed` flag initially to watch the browser actions.
- Once everything is stable, you can run in headless mode for faster execution.

---

## 📜 License

This project is provided for **educational and personal use**.
Please ensure you follow LinkedIn’s Terms of Service when running automation.

```

```
