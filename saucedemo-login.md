# Test Plan: SauceDemo Login

**Target:** https://www.saucedemo.com
**Seed:** tests/seed.spec.ts
**Date:** 2026-07-30

## Overview
Cover the SauceDemo login page validation and authentication flow for key user profiles and error states. Scenarios include a successful login, locked-out user, missing credentials, and invalid authentication.

## Preconditions
- The browser is at the SauceDemo login page: https://www.saucedemo.com
- No authenticated session exists
- Password for valid users is `secret_sauce`

## Scenarios

### Scenario 1.1 — Standard user login succeeds
- **Priority:** P0
- **Tags:** @smoke @regression
- **Preconditions:** Login page is displayed
- **Steps:**
  1. Enter `standard_user` in the Username field — expected: username input contains `standard_user`
  2. Enter `secret_sauce` in the Password field — expected: password input contains `secret_sauce`
  3. Click the Login button — expected: the inventory page loads
- **Assertions:**
  - Inventory page heading or product list is visible after login
  - The current URL includes `/inventory` or the app shows the authenticated inventory container
- **Edge cases considered:**
  - Login button enabled only after both fields are populated
  - Error message is not displayed for valid credentials

### Scenario 1.2 — Locked out user shows an error
- **Priority:** P0
- **Tags:** @regression
- **Preconditions:** Login page is displayed
- **Steps:**
  1. Enter `locked_out_user` in the Username field — expected: username input contains `locked_out_user`
  2. Enter `secret_sauce` in the Password field — expected: password input contains `secret_sauce`
  3. Click the Login button — expected: a locked-out error message appears
- **Assertions:**
  - The page displays a visible error message containing `locked out`
  - The user remains on the login page after submission
- **Edge cases considered:**
  - Error persists if the same locked-out user is resubmitted
  - No inventory page is accessible for locked-out user

### Scenario 1.3 — Empty username submission shows required error
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** Login page is displayed
- **Steps:**
  1. Leave the Username field blank — expected: username field is empty
  2. Enter `secret_sauce` in the Password field — expected: password input contains `secret_sauce`
  3. Click the Login button — expected: a username-required error appears
- **Assertions:**
  - The page shows a visible validation message for missing username
  - The user remains on the login page
- **Edge cases considered:**
  - Error message is shown even when password is provided
  - Username field stays blank after submission

### Scenario 1.4 — Empty password submission shows required error
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** Login page is displayed
- **Steps:**
  1. Enter `standard_user` in the Username field — expected: username input contains `standard_user`
  2. Leave the Password field blank — expected: password field is empty
  3. Click the Login button — expected: a password-required error appears
- **Assertions:**
  - The page shows a visible validation message for missing password
  - The user remains on the login page
- **Edge cases considered:**
  - Error appears even when username is valid
  - Password field remains empty after submission

### Scenario 1.5 — Invalid credentials show authentication error
- **Priority:** P1
- **Tags:** @regression
- **Preconditions:** Login page is displayed
- **Steps:**
  1. Enter `invalid_user` in the Username field — expected: username input contains `invalid_user`
  2. Enter `secret_sauce` in the Password field — expected: password input contains `secret_sauce`
  3. Click the Login button — expected: an invalid credentials error appears
- **Assertions:**
  - The page displays a visible error message for invalid username/password combination
  - The user remains on the login page
- **Edge cases considered:**
  - The same invalid credentials should not grant access
  - Error message appears even when the password is correct but username is invalid

## Not covered (and why)
- Password visibility toggle or keyboard enter key submission — not required for the requested login validation flows
- Performance of login submission and slow network behavior — outside functional validation scope
