<template>
  <section class="relative py-16 md:py-20" aria-labelledby="contact-title">
    <div class="container relative mx-auto px-6 text-center">
      <div
        class="shimmer-card mx-auto max-w-4xl rounded-3xl bg-linear-to-r from-blue-500 to-gray-600 p-12"
      >
        <h2 id="contact-title" class="mb-6 text-3xl font-bold text-white lg:text-4xl">
          ¿Trabajamos juntos en tu próximo proyecto?
        </h2>
        <p class="mb-8 text-xl text-white/90">
          Escríbeme para contarme qué necesitas construir o mejorar.
        </p>
        <div class="flex flex-col justify-center gap-4 sm:flex-row">
          <a
            :href="`mailto:${email}`"
            class="rounded-full bg-white px-8 py-3 font-semibold text-blue-600 transition-colors hover:bg-gray-100"
          >
            Escribirme
          </a>
          <a
            v-if="linkedin"
            :href="linkedin"
            target="_blank"
            rel="noopener noreferrer"
            class="rounded-full border-2 border-white bg-transparent px-8 py-3 font-semibold text-white transition-all hover:bg-white hover:text-blue-600"
          >
            Conectar en LinkedIn
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ email: string; linkedin?: string }>();
</script>
