---
title: Quadra
description: Generador de horarios semanales para negocios que operan por turnos. Un motor de optimización arma el horario respetando cobertura, descansos y equidad, y explica qué turno no se puede cubrir cuando no hay solución.
area: Optimización de horarios
slug: quadra
order: 2
featured: true
role: Diseño y desarrollo full stack, en solitario
year: "2026"
outcome: Motor de optimización y aplicación web funcionando, con las reglas probadas por casos compartidos entre los dos servicios.
stack:
  - Laravel
  - React
  - TypeScript
  - Python
  - FastAPI
  - OR-Tools
  - PostgreSQL
  - Docker
---

## El problema

En un negocio que abre 24/7, como un grifo, el encargado arma el horario de la semana a mano:
cada puesto cubierto en mañana, tarde y noche, un día de descanso por persona, solicitudes de
descanso, voluntarios para doblar turno y, encima, que nadie cargue siempre con los fines de
semana. Cuando el personal cuadra justo, una sola solicitud aprobada rompe todo el horario, y
no es obvio por qué.

## Qué construí

Dos servicios en Docker:

- **Aplicación web en Laravel y React** para el encargado: registra solicitudes y voluntarios,
  pulsa "Generar", ajusta el resultado en una cuadrícula con arrastrar y soltar (cada cambio se
  valida contra las reglas) y publica la semana como imagen y texto para WhatsApp. Incluye
  "Cubrir falta", que sugiere a quién llamar, un panel de equidad y reportes de horas extra en
  Excel. Los colaboradores tienen un portal para ver su horario y pedir descansos desde el celular.
- **Motor en Python con OR-Tools (CP-SAT)**, expuesto con FastAPI solo dentro de la red de Docker.
  Laravel encola la generación como job y el worker llama al motor.

Los puestos se configuran por negocio, así que el mismo sistema sirve para cualquier operación
por turnos, no solo para un grifo.

## Decisiones técnicas

- **Reglas duras y preferencias por separado.** Cobertura, descanso o dobleteo son restricciones
  que no se negocian; fines de semana equitativos o alternar mañana y tarde son preferencias con
  peso configurable. El motor resuelve en dos fases: primero minimiza solo lo que falta por cubrir
  y luego fija ese mínimo para optimizar las preferencias. Así una preferencia nunca rompe una
  regla obligatoria.
- **Explicar en lugar de fallar.** Si no hay horario posible, el motor devuelve qué día y turno
  queda sin cubrir y por qué (por ejemplo, descansos aprobados y ningún voluntario para doblar),
  en vez de un simple "sin solución".
- **Resultados reproducibles.** El solver usa una semilla fija y un límite de tiempo determinista,
  no de reloj: la misma entrada da siempre el mismo horario.
- **Un solo juego de casos para dos validadores.** Las reglas se validan en Python (al generar) y
  en Laravel (al ajustar a mano). Ambos leen los mismos casos en JSON, uno por regla, y deben
  devolver exactamente las mismas violaciones.

## Qué haría distinto

Escribiría la especificación de las reglas y sus casos de prueba antes de la primera línea del
motor. Las fui afinando sobre la marcha, y cada cambio obligaba a tocar el motor, Laravel y los
casos a la vez.
