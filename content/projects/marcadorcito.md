---
title: Marcadorcito
description: Sistema de asistencia para RRHH con marcación geolocalizada por sede, justificaciones, permisos y vacaciones con aprobación de jefes, turnos y reportes.
area: Recursos humanos
slug: marcadorcito
order: 3
featured: true
role: Diseño y desarrollo full stack, en solitario
year: "2026"
outcome: Sistema completo con portales por rol, tests y CI en verde en cada cambio.
stack:
  - Laravel
  - React
  - Inertia
  - TypeScript
  - PostgreSQL
  - Tailwind CSS
---

## El problema

Controlar la asistencia de un equipo repartido en varias sedes, y con parte de la gente en
remoto, suele terminar en hojas de cálculo: marcaciones que no se pueden verificar, tardanzas que
se justifican por chat y saldos de vacaciones que nadie sabe calcular.

## Qué construí

Un monolito Laravel con Inertia y React, con tres portales según el rol:

- **Colaborador** (`/app`): marca entrada y salida desde el celular con su ubicación, justifica
  tardanzas u olvidos y pide permisos o vacaciones.
- **Jefe** (`/jefe`): aprueba solicitudes, sigue la asistencia de su equipo y exporta reportes.
- **Administrador** (`/admin`): sedes con su radio, turnos, feriados, departamentos, políticas de
  la empresa, ajustes de marcaciones y conectores para enviar avisos a otras aplicaciones.

Incluye 2FA y passkeys con Fortify, interfaz en español e inglés y modos de trabajo presencial,
híbrido y remoto.

## Decisiones técnicas

- **Geocerca por sede.** Cada sede tiene coordenadas y un radio; la distancia se calcula con la
  fórmula de Haversine, y una lectura con poca precisión de GPS no cuenta como dentro de la sede
  (el límite es configurable). La empresa elige si una marcación fuera de la sede se rechaza o se acepta marcada
  para revisión.
- **La hora la pone el servidor.** La hora del dispositivo se guarda solo como referencia; así no
  se puede adelantar el reloj del celular para llegar "a tiempo".
- **Trabajo pesado en segundo plano.** Los reportes CSV se generan en cola, y el scheduler cierra
  cada día (faltas y marcaciones incompletas), traslada los saldos de vacaciones cada 1 de enero y
  limpia exportaciones viejas, todo en la zona horaria de la empresa.
- **Cambios auditados.** Cada ajuste de un administrador guarda los valores anteriores y los nuevos,
  con quién lo hizo y desde qué IP.
- **Calidad en cada commit.** Pint, PHPStan, PHPUnit y la revisión de tipos del frontend corren
  en el CI.

## Qué haría distinto

Pensaría desde el inicio en un modo sin conexión para la marcación: en sedes con mala señal, la
marcación debería guardarse en el celular y enviarse al recuperar la conexión.
