---
title: Paymolt
description: Enlaces de pago para que pequeños negocios cobren con tarjeta por internet, integrados con la pasarela Culqi y sin tocar los datos de las tarjetas.
image: paymolt.png
area: Pagos
slug: paymolt
order: 6
featured: true
role: Desarrollo full stack, en solitario
year: "2021"
outcome: Cobros con tarjeta sin que la aplicación almacene datos sensibles.
stack:
  - Laravel
  - Vue.js
  - Inertia.js
  - Tailwind CSS
  - Culqi
repo: https://github.com/dmpb/paymolt
---

## El problema

Muchos vendedores pequeños quieren cobrar con tarjeta por internet, pero no tienen una tienda en
línea ni pueden construir una integración de pagos. Lo que necesitan es algo que puedan mandar por
WhatsApp: un enlace con el monto que el cliente abre y paga.

## Qué construí

Una aplicación en Laravel con Vue e Inertia donde el vendedor crea un enlace de pago con el monto y
el concepto, lo comparte y ve el resultado de cada cobro en un panel.

1. El vendedor crea el enlace.
2. El sistema genera un formulario de pago para ese enlace.
3. El cliente lo abre y paga con tarjeta de crédito o débito.
4. Culqi procesa el pago.
5. Paymolt registra el resultado y lo muestra al vendedor.

## Decisiones técnicas

- **La tarjeta nunca pasa por el servidor.** El formulario de Culqi tokeniza la tarjeta en el
  navegador; Paymolt solo recibe un token y el resultado. Así la aplicación no guarda ni ve datos
  sensibles, y el dinero va directo de la pasarela al vendedor.
- **Laravel con Inertia.** Un solo proyecto con las rutas y la lógica en Laravel y las vistas en
  Vue, sin mantener una API y un frontend por separado.

## Qué haría distinto

Usaría los webhooks de la pasarela para confirmar cada pago en el servidor, en lugar de depender
solo de la respuesta que llega al navegador.
