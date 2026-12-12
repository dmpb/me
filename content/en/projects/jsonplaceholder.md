---
title: JSONPlaceholder API
description: REST API built with Laravel that mimics a real backend to make integration testing of frontend applications easier.
image: jsonplaceholder.png
slug: jsonplaceholder
order: 5
year: "2021"
stack:
  - Laravel
  - Vue.js
  - Inertia.js
  - Tailwind CSS
  - REST API
repo: https://github.com/dmpb/jsonplaceholder
---

## About the project

JSONPlaceholder is a **REST API designed to mimic a real backend**, so developers can test frontend
applications or integrations with HTTP services.

It reproduces the typical behavior of an API used by modern web applications.

## Available resources

| Endpoint | Records |
|--------|--------|
| /users | 14 |
| /posts | 60 |
| /comments | 260 |
| /todos | 20 |

## HTTP operations

| Method | Endpoint |
|------|------|
| GET | /users |
| GET | /posts/1/comments |
| POST | /users/1/todos |
| PUT | /todos/1 |
| DELETE | /todos/1 |
