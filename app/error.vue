<template>
  <NuxtLayout>
    <section class="bg-band text-band-ink">
      <div class="wrap py-20 md:py-28">
        <p class="text-band-muted">Error {{ error.statusCode }}</p>
        <h1 class="type-display mt-3 text-[2.441rem] md:text-[3.815rem]">{{ title }}</h1>
        <p class="mt-5 max-w-[52ch] text-lg text-band-muted">{{ description }}</p>
        <button type="button" class="btn-primary mt-8" @click="clearError({ redirect: '/' })">
          Volver al inicio
        </button>
      </div>
    </section>
  </NuxtLayout>
</template>

<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{ error: NuxtError }>();

const isNotFound = computed(() => props.error.statusCode === 404);
const title = computed(() => (isNotFound.value ? "Esta página no existe" : "Algo salió mal"));
const description = computed(() =>
  isNotFound.value
    ? "Revisa la dirección o vuelve al inicio para ver mis proyectos."
    : "Recarga la página. Si el error continúa, vuelve al inicio."
);

useHead({
  title: `${props.error.statusCode} - Daniel Ponce`,
  meta: [{ name: "robots", content: "noindex" }],
});
</script>
