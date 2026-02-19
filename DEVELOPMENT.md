# 🛠️ AutoAppeal Development Guide

This guide details the setup required to run the AutoAppeal clinical advocacy engine in a local development environment.

## 🏗️ The Simulation Environment
By default, this repository operates in **High-Fidelity Simulation Mode**:
- **Stripe**: Handshakes are simulated via `stripeService.ts`. Redirects happen immediately to `#/success`.
- **Phaxio**: Fax transmissions are simulated in `DashboardPage.tsx`. Retries use a randomized failure logic (15% rate).
- **Gemini**: The logic extraction currently uses dummy text in `handleProcess`. 

## 🚀 Quick Start
1. **Clone & Install**:
   ```bash
   git clone <repository-url>
   npm install
   ```

2. **Configure Environment**:
   Create a `.env` file (strictly for local development):
   ```env
   API_KEY=your_gemini_3_pro_key      # Required for AI synthesis
   VITE_STRIPE_PUB=pk_test_...        # For real Stripe handshake
   VITE_SUPABASE_URL=https://...      # Audit log persistence
   VITE_SUPABASE_ANON=your_key        # Public access key
   ```

3. **Launch Dev Server**:
   ```bash
   npm run dev
   ```

## 🧪 Simulation vs. Production Matrix
| Feature | Current (Simulated) | Production (Required) |
| :--- | :--- | :--- |
| **PDF Extraction** | Static Mock Strings | OCR / PDF-to-Text Edge Function |
| **Payments** | Immediate Success Redirect | Stripe Checkout + Webhook Confirmation |
| **Faxing** | Console Logging | Phaxio API Node.js Proxy |
| **Audit Logs** | Session Storage / Local Supabase | Authenticated RLS Supabase Instance |

## 💻 Recommended Setup
- **Cursor / VS Code**: Ensure the "Tailwind CSS" and "ESLint" extensions are active.
- **Node.js**: v20+ required for Gemini 3 Pro SDK compatibility.
- **Stripe CLI**: Install for testing webhooks locally: `stripe listen --forward-to localhost:3000/api/webhooks`.

---
**Security Warning**: Never hardcode clinical data into local tests. Use the `VIBE.md` standards for clinical-grade code cleanliness.
