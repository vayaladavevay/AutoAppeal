# 🛡️ AutoAppeal Production Deployment Manifest

Deployment of AutoAppeal requires strict adherence to HIPAA and SOC-2 security protocols. This document outlines the mandatory architecture for production readiness.

## 🏗️ Production Bridge Architecture
AutoAppeal is a "Stateless Frontend." To remain secure, it requires a **Backend Bridge** (Vercel Functions or AWS Lambda) to handle secret keys:

1. **Stripe Bridge**:
   - `POST /api/create-session`: Handles session creation with the `STRIPE_SECRET_KEY`.
   - `POST /api/webhooks`: Listens for `checkout.session.completed` to provision the "Clinical Growth" tier.
2. **Phaxio Proxy**:
   - `POST /api/transmit`: Receives synthesized appeal text, attaches the clinic's digital signature, and calls the Phaxio API via secret credentials.
3. **AI Extraction Edge**:
   - `POST /api/extract`: Receives raw PDF bytes, performs OCR (via Gemini 3 Pro), and returns structured clinical logic to the UI.

## 📦 Mandatory Production Checklist

### 1. Data Sovereignity (HIPAA)
- [ ] **BAA Signature**: Ensure the `OnboardingFlow.tsx` links to a legally reviewed PDF version of your Business Associate Agreement.
- [ ] **Encryption**: Enforce TLS 1.3 on all endpoints. Database must have TDE (Transparent Data Encryption) enabled.
- [ ] **Audit Trail**: Supabase `appeals` table must be strictly monitored. No PHI columns allowed.

### 2. Infrastructure Hardening
- [ ] **HSTS**: `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
- [ ] **CSP**: Content Security Policy must whitelist `esm.sh`, `stripe.com`, and `google.com`.
- [ ] **WAF**: Enable Cloudflare or Vercel WAF to mitigate bot attacks on clinical dashboards.

### 3. API Key Rotation
- [ ] **Gemini 3 Pro**: Use Google Cloud Secret Manager for the `API_KEY`. Rotate every 90 days.
- [ ] **Stripe Keys**: Ensure `pk_live_` keys are restricted to the production domain.

## 🚀 Execution Steps
1. **Build Application**: `npm run build`.
2. **Verify Statelessness**: Run a network trace to ensure no `multipart/form-data` (PDFs) are sent to unauthorized domains.
3. **Deploy Bridge**: Deploy the `/api` directory to your edge environment.
4. **Provision Subscriptions**: Sync the Stripe Product IDs with the `PricingPage.tsx` constants.

---
**Deployment Authority**: Senior Principal Security Architect signature required for final push to `production`.
