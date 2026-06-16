# expo-fintech-kyc-savings

A **React Native + Expo** (managed workflow) POC for a gamified savings fintech app, built with **TypeScript**, **Zustand** for state management, and **expo-router** for navigation. It showcases the full V1 feature set of a modern European neobank: DSP2/PSD2 open-banking aggregation (Powens-style), Onfido-style KYC liveness + ID verification, four smart savings rules, a gamification engine with points/badges/streaks, and RevenueCat-style premium subscription gating - all runnable from a simulator with zero external services.

## Demo

![Demo](screenshots/demo.gif)

## Screenshots

| Dashboard | KYC | Connect bank |
|---|---|---|
| ![Dashboard](screenshots/01-dashboard.png) | ![KYC](screenshots/02-kyc.png) | ![Connect bank](screenshots/03-bank-connect.png) |

| Smart rules | Progress | Premium |
|---|---|---|
| ![Smart rules](screenshots/04-rules.png) | ![Progress](screenshots/05-gamification.png) | ![Premium](screenshots/06-subscription.png) |

## Flow

```mermaid
flowchart TD
  KYC[1. KYC - Onfido-style liveness + ID] -->|verified| RULES
  BANK[2. Open banking - DSP2/PSD2 consent + aggregation] -->|accounts| RULES
  RULES[3. Smart savings rules - round-up / activity / payday / baby] -->|auto-save| BAL[4. Savings balance - EUR]
  BAL -->|award points| GAME[5. Gamification - points / level / streak / badges]
  PREM[Premium gate - RevenueCat entitlement] -. unlocks .-> RULES
  PREM -. unlocks .-> GAME
```

![Flow diagram](screenshots/flow-diagram.png)

## Features

- **Dashboard** - shows total saved balance, active rule count, points, day streak, and level at a glance
- **KYC flow** - Onfido-style 3-step state machine: liveness capture, ID document upload, server-side poll; status cycles through `idle / running / approved / rejected / failed`
- **Open-banking / DSP2** - Powens-style bank-connection flow; lists 6 French and European banks and simulates PSU consent + account aggregation returning a masked IBAN and balance
- **Smart savings rules** - 4 rule types: round-ups (spare change from card debits), activity-based (per step-goal trigger), payday percentage (% of incoming salary), baby savings (fixed monthly amount); each rule can be toggled on/off independently
- **Gamification** - points award system, level progression (1 + floor(points / 500)), 17-day streak counter, and 6 badges (3 unlocked, 3 locked)
- **Premium subscription** - RevenueCat-style entitlement gating; simulates purchase and restore-purchases flows

## Stack

- **Expo** ~51.0 (managed workflow, EAS Build ready)
- **React Native** 0.74
- **TypeScript** ~5.3 (strict)
- **Zustand** ^4.5 - lightweight state management (3 stores)
- **expo-router** ~3.5 - file-based navigation
- **expo-camera** ~15.0 - KYC liveness capture
- **expo-image-picker** ~15.0 - ID document upload
- **expo-local-authentication** ~14.0 - biometrics (Face ID / Touch ID)
- **expo-secure-store** ~13.0 - secure token storage

## Architecture

```
app/               expo-router routes (file-based, Stack navigator)
  _layout.tsx      root Stack with dark-theme header
  index.tsx        Dashboard screen
  kyc.tsx          KYC verification screen
  bank-connect.tsx Open-banking connection screen
  rules.tsx        Smart rules toggle screen
  gamification.tsx Progress, badges, and streaks screen
  subscription.tsx Premium subscription screen
src/
  store/           Zustand stores (in-memory, no persistence)
    savingsStore.ts  balance, linkedAccounts, smartRules
    kycStore.ts      KYC status state machine
    gamificationStore.ts  points, level, streak, badges
  services/        Async service layer (mock implementations)
    openBanking.ts   listAvailableBanks(), connectBank()
    kyc.ts           verifyLiveness(), uploadIdDocument(), pollKycStatus()
    savingsRules.ts  applyRoundUp(), applyPaydayPercent(), runRules(), ...
    subscriptions.ts purchasePremium(), restorePurchases(), isPremiumActive()
screenshots/       README preview assets
```

```mermaid
flowchart TD
    subgraph Screens["Screens (expo-router)"]
        A[Dashboard\nindex.tsx]
        B[KYC\nkyc.tsx]
        C[Connect Bank\nbank-connect.tsx]
        D[Smart Rules\nrules.tsx]
        E[Gamification\ngamification.tsx]
        F[Subscription\nsubscription.tsx]
    end

    subgraph Stores["Zustand Stores (in-memory)"]
        S1[savingsStore\nbalance · rules · accounts]
        S2[kycStore\nstatus state machine]
        S3[gamificationStore\npoints · level · streak · badges]
    end

    subgraph Services["Service Layer (simulated async)"]
        SV1[openBanking.ts\nlistAvailableBanks · connectBank]
        SV2[kyc.ts\nverifyLiveness · uploadIdDocument · pollKycStatus]
        SV3[savingsRules.ts\napplyRoundUp · applyPaydayPercent · runRules]
        SV4[subscriptions.ts\npurchasePremium · restorePurchases]
    end

    subgraph MockBackend["Mock Back-end (in-process, no network)"]
        M1[BANKS list\nBNP · SG · CA · Revolut · N26 · Boursorama]
        M2[KYC simulator\nalways resolves approved after 2.6 s]
        M3[Subscription stub\npurchase returns ok true]
    end

    A --> S1
    A --> S3
    B --> S2
    B --> SV2
    C --> S1
    C --> SV1
    D --> S1
    D --> SV3
    E --> S3
    F --> SV4

    SV1 --> M1
    SV2 --> M2
    SV4 --> M3
```

## Mock data

All data lives in-process - no real server, no API keys needed.

**`src/store/savingsStore.ts`** seeds the app with:
- Opening balance of **284.37 EUR**
- 4 smart rules pre-loaded: `round_up` (enabled, multiplier 1), `activity` (disabled, 0.50 EUR/trigger), `payday_percent` (enabled, 5%), `baby_savings` (disabled, 20 EUR/month)

**`src/store/gamificationStore.ts`** seeds:
- **1 240 points**, level **4**, **17-day streak**
- 6 badges: `first_save`, `week_streak`, `round_up_100` (unlocked), `payday_hero`, `baby_steps`, `level_10` (locked)

**`src/services/openBanking.ts`** contains a hard-coded `BANKS` list:
- BNP Paribas (FR), Societe Generale (FR), Credit Agricole (FR), Revolut (EU), N26 (EU), Boursorama (FR)
- `connectBank()` simulates a 1 s consent flow and returns a synthetic `LinkedAccount` with IBAN `FR76 **** **** **** **** **** 042` and balance 1 834.22 EUR

**`src/services/kyc.ts`** simulates the 3-step Onfido flow:
- `verifyLiveness()` resolves after 800 ms with `{ ok: true }`
- `uploadIdDocument()` resolves after 800 ms with a random `checkId`
- `pollKycStatus()` resolves after 1 000 ms with status `approved`

**`src/services/subscriptions.ts`** stubs RevenueCat entitlements:
- `purchasePremium()` always returns `{ ok: true }` after 600 ms
- `restorePurchases()` returns `{ ok: true, message: 'No purchases found.' }` after 400 ms
- `isPremiumActive()` returns `false` by default (free tier shown on launch)

## Run

```bash
npm install
npx expo start --ios
```

Press `i` in the Expo CLI to open the iOS Simulator, or scan the QR code with the Expo Go app on a physical device.
