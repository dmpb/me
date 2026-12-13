---
title: Paymolt
description: Payment links that let small businesses take card payments online, integrated with the Culqi gateway and without handling card data.
image: paymolt.png
area: Payments
slug: paymolt
order: 6
featured: true
role: Full stack development, solo
year: "2021"
outcome: Card payments without the application storing sensitive data.
stack:
  - Laravel
  - Vue.js
  - Inertia.js
  - Tailwind CSS
  - Culqi
repo: https://github.com/dmpb/paymolt
---

## The problem

Many small sellers want to take card payments online, but they have no online store and cannot
build a payment integration. What they need is something they can send over WhatsApp: a link with
the amount that the customer opens and pays.

## What I built

A Laravel application with Vue and Inertia where sellers create a payment link with an amount and a
description, share it and see the result of each charge on a dashboard.

1. The seller creates the link.
2. The system generates a payment form for that link.
3. The customer opens it and pays with a credit or debit card.
4. Culqi processes the payment.
5. Paymolt records the result and shows it to the seller.

## Technical decisions

- **The card never touches the server.** Culqi's form tokenizes the card in the browser; Paymolt only
  receives a token and the result. The application never stores or sees sensitive data, and the
  money goes straight from the gateway to the seller.
- **Laravel with Inertia.** A single project with routes and logic in Laravel and views in Vue,
  without maintaining a separate API and frontend.

## What I would do differently

I would use the gateway's webhooks to confirm each payment on the server, instead of relying only on
the response that reaches the browser.
