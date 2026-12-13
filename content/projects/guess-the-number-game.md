---
title: Guess the Number Game
description: Juego interactivo desarrollado con JavaScript donde el usuario debe adivinar un número aleatorio entre 1 y 100.
image: guessthenumber.png
slug: guess-the-number-game
order: 10
archived: true
stack:
  - HTML
  - CSS
  - JavaScript
  - Docker
repo: https://github.com/dmpb/guess-the-number-game
---

Aplicación web sencilla en la que el usuario debe adivinar un número secreto generado aleatoriamente por el sistema. El juego proporciona retroalimentación en cada intento para ayudar al usuario a encontrar la respuesta correcta.

## Descripción

Al iniciar la aplicación, se genera un número aleatorio.  
El usuario debe ingresar un número e intentar adivinarlo.

En cada intento, el sistema responde:

- Si el número es mayor al secreto → "Muy alto"
- Si el número es menor al secreto → "Muy bajo"
- Si el número es correcto → el juego finaliza

El objetivo es acertar el número en la menor cantidad de intentos posible.

## Cómo ejecutar el proyecto

### Opción 1: Con Docker

1. Construye la imagen:

```bash
docker build -t guess-the-number-game .
```

2. Levanta el contenedor:

```bash
docker run --rm -p 8080:80 guess-the-number-game
```

3. Abre en el navegador:

```
http://localhost:8080
```

### Opción 2: Sin Docker (PHP integrado)

1. Desde la raíz del proyecto:

```bash
php -S localhost:8080 -t public
```

2. Abre en el navegador:

```
http://localhost:8080
```
