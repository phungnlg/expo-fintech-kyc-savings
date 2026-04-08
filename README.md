# expo-fintech-kyc-savings

A React Native + Expo POC for a gamified savings fintech app, showcasing the full V1 stack used in modern European neobanks (DSP2 open banking, KYC liveness, automatic savings, subscriptions).

![App preview](screenshots/hero.png)

## Screens

| Dashboard | KYC | Connect bank |
|---|---|---|
| ![Dashboard](screenshots/01-dashboard.png) | ![KYC](screenshots/02-kyc.png) | ![Connect bank](screenshots/03-bank-connect.png) |

| Smart rules | Progress | Premium |
|---|---|---|
| ![Smart rules](screenshots/04-rules.png) | ![Progress](screenshots/05-gamification.png) | ![Premium](screenshots/06-subscription.png) |

## Tech stack

- Expo (Managed, EAS Build)
- TypeScript (strict)
- Zustand for state management
- expo-router for navigation
- expo-camera for KYC liveness and ID scan
- expo-local-authentication for biometrics
- expo-secure-store for secure token storage

## What this POC covers

- Powens-style DSP2 open banking connection flow (read-only account aggregation)
- Onfido-style KYC: liveness capture + ID document scan with a 3-step state machine
- 4 Smart Savings Rules: round-ups, activity-based, payday percentage, baby savings
- Gamification engine: points, badges, streaks, level progression
- RevenueCat-style premium subscription gating
- Clean architecture: screens / store / services / components
- Clean, minimal UI designed for daily use

## Project structure

```
app/               expo-router routes (index, kyc, bank-connect, rules, gamification, subscription)
src/
  store/           Zustand stores (savings, kyc, gamification)
  services/        openBanking, kyc, savingsRules, subscriptions
  components/      shared UI primitives
screenshots/       README preview assets
```

## Running it

```bash
npm install
npx expo start --ios
```

Then press `i` in the Expo CLI to open the iOS simulator, or scan the QR code with Expo Go on a physical device.

## Keywords

React Native, Expo, TypeScript, Fintech, Savings, Open Banking, DSP2, PSD2, Powens, KYC, Onfido, Liveness, ID Scan, ID Verification, RevenueCat, Stripe, Apple IAP, Google Play Billing, Round-ups, Gamification, Points, Badges, Streaks, Smart Rules, Zustand, expo-router, expo-camera, expo-local-authentication, expo-secure-store, Clean Architecture, Biometrics, Face ID, Touch ID

## Status

POC / reference implementation. Designed as a portfolio showcase; not a production-ready fintech app.
