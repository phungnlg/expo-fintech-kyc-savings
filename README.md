# expo-fintech-kyc-savings

A React Native + Expo POC for a gamified savings fintech app, showcasing the full V1 stack used in modern European neobanks (DSP2 open banking, KYC liveness, automatic savings, subscriptions).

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
- Onfido-style KYC: liveness capture + ID document scan
- 4 Smart Savings Rules: round-ups, activity-based, payday percentage, baby savings
- Gamification engine: points, badges, streaks, level progression
- RevenueCat-style premium subscription gating
- Clean architecture: screens / store / services / components
- Clean, minimal UI designed for daily use

## Project structure

```
src/
  screens/        DashboardScreen, KYCScreen, BankConnectionScreen, SmartRulesScreen, GamificationScreen, SubscriptionScreen
  store/          Zustand stores (savings, kyc, wallet, gamification)
  services/       openBanking, kyc, savingsRules, subscriptions
  components/     shared UI primitives
```

## Keywords

React Native, Expo, TypeScript, Fintech, Savings, Open Banking, DSP2, PSD2, Powens, KYC, Onfido, Liveness, ID Scan, ID Verification, RevenueCat, Stripe, Apple IAP, Google Play Billing, Round-ups, Gamification, Points, Badges, Streaks, Smart Rules, Zustand, expo-router, expo-camera, expo-local-authentication, expo-secure-store, Clean Architecture, Biometrics, Face ID, Touch ID

## Status

POC / reference implementation. Designed as a portfolio showcase; not a production-ready fintech app.
