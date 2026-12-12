<template>
  <div class="flex min-h-screen flex-col">
    <a href="#contenido" class="skip-link print:hidden">Saltar al contenido</a>

    <header class="sticky top-0 z-50 border-b border-rule bg-paper/90 backdrop-blur-sm print:hidden">
      <div class="wrap flex h-16 items-center justify-between gap-4">
        <NuxtLink to="/" class="type-display text-lg tracking-tight" aria-label="Daniel Ponce, inicio">
          Daniel Ponce
        </NuxtLink>
        <NavLinks />
      </div>
    </header>

    <main id="contenido" class="flex-1">
      <slot />
    </main>

    <footer class="border-t border-rule py-8 text-sm text-muted print:hidden">
      <div class="wrap flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p>© {{ year }} Daniel Marcelo Espinoza Ponce</p>
        <p>
          Hecho con Nuxt.
          <a href="https://github.com/dmpb/me" target="_blank" rel="noopener noreferrer" class="link">
            Ver el código de este sitio
          </a>
        </p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const year = new Date().getFullYear();
</script>

<style scoped>
.skip-link {
  position: absolute;
  left: 1rem;
  top: -3rem;
  z-index: 100;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  background: var(--accent);
  color: #0e1a2b;
  font-weight: 600;
}
.skip-link:focus {
  top: 1rem;
}
</style>
