<template>
  <section class="relative py-16 md:py-20" aria-labelledby="certificates-title">
    <div class="container relative mx-auto px-6">
      <UiSectionHeading id="certificates-title">
        Certificados
        <template #description>
          Formación continua y especialización en desarrollo web.
        </template>
      </UiSectionHeading>
      <div class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <CertificateCard
          v-for="certificate in certificates"
          :key="certificate.id"
          :certificate="certificate"
        />
      </div>
      <div class="mt-10 text-center">
        <NuxtLink
          to="/certificates"
          class="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-blue-500 to-gray-600 px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90"
        >
          Ver todos los certificados
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { CertificatesCollectionItem } from "@nuxt/content";

defineProps<{ certificates: CertificatesCollectionItem[] }>();
</script>
