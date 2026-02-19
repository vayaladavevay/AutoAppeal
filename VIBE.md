# AutoAppeal: Project Manifest & Vibe Guide

> **Persona**: Senior Principal Full-Stack Engineer & Security Architect.
> **Mission**: Automate the $58 manual insurance appeal into a $2 AI-driven, zero-retention workflow.

## 🏗️ Architecture Stack
- **Frontend**: React 19 (ESM) + Tailwind CSS + Lucide Icons.
- **Intelligence**: Gemini 3 Pro (via `@google/genai`).
- **Security**: Stateless ephemeral processing. PHI never touches persistent storage.
- **Faxing**: Phaxio Integration (Simulated).
- **Backend**: Supabase (Stateless Schema).

## 🛡️ Security Guardrails (Non-Negotiable)
1. **Zero Retention**: No PHI (Patient Name, DOB, Clinical Text) can be stored in the database.
2. **In-Memory Only**: Clinical data extraction and AI reasoning happen in server RAM and are purged after the session.
3. **Auditability**: We only track `claim_reference`, `insurance_payer`, and `status`.

## 🎨 UI/UX Vibe
- **Theme**: Medical Professional / Enterprise SaaS.
- **Colors**: Slate-900 (Primary), Blue-600 (Action), Green-600 (Success).
- **Vibe**: High-trust, clean, fast, and authoritative.
- **Components**: Rounded-2xl (16px) or Rounded-3xl (24px).

## 🛠️ Coding Patterns
- Use **Functional Components** with explicit interfaces for props.
- **Lucide-React** for all iconography.
- **Tailwind** for 100% of styling (avoid custom CSS).
- **Gemini 3 Pro** for medical-legal reasoning.

## 🚀 AI-Assisted "Vibe Coding" Workflow
When asking for updates, maintain the context of a **HIPAA-compliant, security-first engineer**. Always verify that any new feature does not inadvertently store PHI.