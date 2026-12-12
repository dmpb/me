<template>
  <UiCard class="p-6">
    <div class="mb-5 overflow-hidden rounded-xl">
      <img
        :src="publicPath(`certificates/${certificate.image}`)"
        :alt="`Certificado: ${certificate.title}`"
        loading="lazy"
        class="h-48 w-full object-cover"
      />
    </div>
    <h3 class="mb-3 text-xl font-semibold text-white">{{ certificate.title }}</h3>
    <p class="text-sm text-gray-300">Aprobado el {{ formatDay(certificate.date) }}</p>
  </UiCard>
</template>

<script setup lang="ts">
import type { CertificatesCollectionItem } from "@nuxt/content";

defineProps<{ certificate: CertificatesCollectionItem }>();
</script>
