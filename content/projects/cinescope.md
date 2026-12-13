---
title: CineScope
description: Catálogo de películas inspirado en Netflix que consume la API de TMDb, con renderizado en servidor e ISR para cargar rápido sin perder datos actualizados.
image: cinescope.png
area: Catálogo
slug: cinescope
order: 5
featured: true
role: Desarrollo frontend, en solitario
year: "2026"
outcome: Home que se sigue mostrando aunque falle una de sus fuentes de datos.
stack:
  - Next.js
  - React
  - TypeScript
  - Tailwind CSS
  - Playwright
demo: https://cine-scope-hazel.vercel.app
repo: https://github.com/dmpb/CineScope
---

## El problema

Un catálogo de películas tiene que mostrar decenas de listas (tendencias, populares, por género) y
cada una es una llamada a una API externa. Si todo se pide desde el navegador, la portada tarda en
aparecer; si se genera solo al publicar, los datos quedan viejos.

## Qué construí

Una aplicación en Next.js (App Router) para explorar películas: portada con una película destacada
y su tráiler, filas por categoría y por género, búsqueda dinámica y una vista de detalle por película.
Todo es responsive y está pensado para recorrerse rápido, como un servicio de streaming.

## Decisiones técnicas

- **Server Components e ISR.** Las listas se obtienen en el servidor y se regeneran cada cierto
  tiempo: el usuario recibe HTML ya armado y los datos se renuevan sin volver a desplegar.
- **Una capa propia sobre TMDb.** Los componentes no conocen la API: piden datos a un módulo que
  centraliza las llamadas, la autenticación y la forma de los datos. Cambiar de proveedor toca un solo lugar.
- **Render parcial ante fallos.** Cada bloque de la portada se pide por separado; si uno falla, la
  página se muestra igual sin ese bloque y el servidor registra cuál falló y cuánto tardó cada uno.

## Calidad

Lint, chequeo de tipos y tests antes de cada cambio, y pruebas de humo con Playwright para los flujos
principales: de la portada al detalle y la búsqueda por parámetro en la URL. El entorno de desarrollo
corre en Docker para que sea igual en cualquier máquina.

## Qué haría distinto

Agregaría desde el inicio caché compartida entre bloques: varias filas piden datos que se solapan.
