<template>
  <NuxtLayout>
    <section class="container mx-auto flex min-h-[60vh] max-w-2xl items-center px-6">
      <div class="space-y-6">
        <p class="text-7xl font-extrabold text-blue-400">{{ error.statusCode }}</p>
        <h1 class="text-3xl font-bold text-white">{{ title }}</h1>
        <p class="text-gray-300">{{ description }}</p>
        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-full bg-blue-500 px-6 py-3 font-semibold text-white hover:bg-blue-600"
          @click="clearError({ redirect: '/' })"
        >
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
const title = computed(() =>
  isNotFound.value ? "Esta página no existe" : "Algo salió mal"
);
const description = computed(() =>
  isNotFound.value
    ? "Revisa la dirección o vuelve al inicio para ver mis proyectos."
    : "Recarga la página. Si el error continúa, vuelve al inicio."
);

useHead({ title: `${props.error.statusCode} - Daniel Ponce` });
</script>
