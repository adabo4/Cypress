# Cypress Testing Project – dovoznakupov.sk

This project contains basic end-to-end (E2E) tests created using Cypress.

## 📌 Project Goal

The goal of this project is to test the functionality of the website:
https://www.dovoznakupov.sk

The tests simulate a real user flow – from selecting products to completing an order.

---

## 🧪 Test Scenarios

- Navigate through different product subcategories (e.g. snacks, beverages)
- Select products and add them to the shopping cart
- Verify that each added product contains correct attributes (name, price, etc.)
- Proceed through the checkout process step by step
- Complete the order flow up to the final stage

---

## 🏗️ Structure

The project uses the **Page Object Model (POM)** pattern.

- Each page (or subpage) is implemented as a separate class
- Tests are organized for better readability and maintainability

---

## 🛠️ Technologies Used

- Cypress
- JavaScript

---

## ▶️ How to Run

1. Install dependencies:

```bash
npm install
```

2. Open Cypress:

```bash
npx cypress open
```
