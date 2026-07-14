# Servisin Admin Dashboard

Administrative dashboard for **Servisin**, a Technopreneur course prototype that connects customers with home-appliance repair technicians.

This repository contains the web-based admin interface. The wider project also includes a React Native client and a Laravel backend. It is an academic MVP, not a production marketplace with live users.

## Responsibilities

The dashboard supports the operational side of the Servisin prototype, including administrative views and workflows connected to the Laravel API.

## Tech stack

- React 19
- TypeScript
- Vite
- Axios
- Lucide React

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and point `VITE_API_BASE_URL` to the Servisin backend:

   ```env
   VITE_API_BASE_URL=http://localhost:8000/api
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

## Verification

```bash
npm run typecheck
npm run build
```

## Related repositories

- [Mobile frontend](https://github.com/ezradesmonds/servisin-front)
- [Laravel backend](https://github.com/ezradesmonds/servisin-backend)

## Project context

Ezra's primary contribution to Servisin was the Laravel backend, with additional React Native frontend work. Product and business artifacts—including user personas, customer journey, competitor analysis, Figma prototype, Business Model Canvas, financial model, and IRR analysis—were co-developed through group discussion.
