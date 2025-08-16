# Client Onboarding Form

A simple client onboarding form built with **Next.js**, **React Hook
Form**, and **Zod**.\
The form collects client details, validates them, and submits to an API
endpoint defined in an environment variable.

------------------------------------------------------------------------

## 🚀 Features

-   **Validation**: Powered by Zod + React Hook Form\
-   **Accessible UX**: Labels, focus states, inline errors, keyboard
    navigation\
-   **Form Fields**:
    -   Full name (2--80 chars, only letters/spaces)\
    -   Email (valid format)\
    -   Company name (2--100 chars)\
    -   Services interested in (multi-select checkboxes)\
    -   Budget (optional, 100--1,000,000 USD, integer)\
    -   Project start date (must be today or later)\
    -   Accept terms (required)\
-   **UX details**:
    -   Submit button disabled during submission\
    -   Values persist on validation errors\
    -   Success message on 2xx response with submitted summary\
    -   Error message on non-2xx or network error\
-   **Environment variable support** via `.env.local`\
-   **Unit tests** for Zod schema (bonus)\
-   **Optional**: Pre-filling values from URL query params

------------------------------------------------------------------------

## 🛠️ Tech Stack

-   [Next.js](https://nextjs.org/) (App Router)\
-   [React Hook Form](https://react-hook-form.com/)\
-   [Zod](https://zod.dev/)\
-   [@hookform/resolvers](https://react-hook-form.com/api/useform/#resolver)\
-   [TypeScript](https://www.typescriptlang.org/)

------------------------------------------------------------------------

## 📂 Project Structure

    src/
      components/
        OnboardForm.tsx     # Main form component
      lib/
        validation.ts       # Zod schema + types
      app/
        page.tsx            # Root page renders the form
    .env.local              # Environment variables
    tests/
      validation.test.ts    # Unit tests for Zod schema

------------------------------------------------------------------------

## ⚙️ Setup

### 1. Clone & install

``` bash
git clone https://github.com/UdariSathsarani1001/client-onboarding-form-simple.git
cd client-onboarding-form-simple
npm install
```

### 2. Environment variables

Create a `.env.local` file in the project root:

    NEXT_PUBLIC_ONBOARD_URL=https://jsonplaceholder.typicode.com/posts

> ⚠️ Must start with `NEXT_PUBLIC_` for client-side access.\
> This file is ignored by Git by default.

### 3. Run locally

``` bash
npm run dev
```

Visit <http://localhost:3000>.

### 4. Run tests

``` bash
npm run test
```