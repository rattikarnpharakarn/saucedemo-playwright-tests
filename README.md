# Playwright Login Test Suite

E2E Automation tests for [Sauce Demo](https://www.saucedemo.com) using Playwright + TypeScript

## 🛠️ Tools
- Playwright
- TypeScript
- Page Object Model

## 📁 Project Structure
```
playwright-tests/
├── tests/
│   └── login.spec.ts       ← test cases
├── pages/
│   └── LoginPage.ts        ← Page Object Model
├── test-data/
│   └── users.ts            ← test data
└── playwright.config.ts    ← config
```

## 🚀 How to Run
```bash
# Install dependencies
npm install

# Run all tests
npx playwright test

# Run with browser visible
npx playwright test --headed

# Run specific file
npx playwright test tests/login.spec.ts
```

## 📋 Test Cases
| TC ID | Test Case | Status |
|-------|-----------|--------|
| TC-LOG-001 | Login with valid credentials | ✅ Pass |
| TC-LOG-002 | Login with locked out user | ✅ Pass |
| TC-LOG-003 | Login with wrong password | ✅ Pass |
| TC-LOG-004 | Login with empty username | ✅ Pass |
| TC-LOG-005 | Login with empty password | ✅ Pass |

