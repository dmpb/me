---
title: Perulytics
description: Plataforma que seguía en tiempo real el conteo de la elección presidencial peruana de 2026, con foco en la disputa por el segundo lugar y el pase a la segunda vuelta.
image: perulytics.png
area: Datos en tiempo real
slug: perulytics
order: 1
featured: true
role: Diseño y desarrollo full stack, en solitario
year: "2026"
outcome: Backend y dashboard en producción durante el conteo de la primera vuelta.
stack:
  - NestJS
  - PostgreSQL
  - Prisma
  - Next.js
  - TypeScript
  - Recharts
repo: https://github.com/dmpb/Perulytics
---

## El problema

En la primera vuelta de 2026 la pregunta no era quién ganaba, sino quién pasaba a la segunda
vuelta: el segundo lugar se definía por pocos votos y cambiaba con cada actualización de la ONPE.
La web oficial muestra el estado del momento, pero no cómo evoluciona la diferencia entre dos
candidatos ni hacia dónde se mueve.

## Qué construí

Una plataforma de dos piezas:

- **Backend en NestJS** ([código](https://github.com/dmpb/Perulytics)): consulta los resultados
  de la ONPE cada dos minutos, guarda cada lectura como un *snapshot* histórico en PostgreSQL y expone
  una API REST pensada para dashboards: ranking, evolución del voto y comparativas entre candidatos.
- **Dashboard en Next.js** ([código](https://github.com/dmpb/Perulytics-web)): pone en el centro la
  disputa por el segundo lugar (diferencia en porcentaje y en votos, y el *momentum* de cada
  candidato) y muestra siempre el avance de actas procesadas y el estado de la ingesta.

## Decisiones técnicas

- **Guardar snapshots en lugar de solo el último resultado.** La ONPE solo da el estado actual;
  conservar cada lectura es lo que permite dibujar tendencias y calcular el momentum.
- **Polling desde el dashboard.** Los datos cambian cada pocos minutos, no cada segundo; consultar
  la API en intervalos es más simple y robusto que mantener websockets abiertos para algo así.
- **Ingesta tolerante a fallos.** La fuente no es una API pública documentada y a veces responde
  con una página anti-bot en lugar de datos. La ingesta detecta cuando no llega JSON, registra el
  error y espera la siguiente lectura, así la serie histórica no se ensucia; el dashboard muestra
  siempre el estado de la ingesta.

## Resultado

El sistema funcionó durante el conteo de la primera vuelta. Pasada la elección, el despliegue se
retiró; el código de ambas partes sigue disponible en GitHub.

## Qué haría distinto

Publicaría desde el inicio una versión estática con el histórico completo, para que el proyecto
siguiera navegable cuando terminara la elección.
