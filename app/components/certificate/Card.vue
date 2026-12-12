<template>
  <figure>
    <a
      :href="src"
      target="_blank"
      rel="noopener noreferrer"
      class="block overflow-hidden rounded-xl border border-rule bg-surface"
    >
      <NuxtImg
        format="webp"
        :src="`/certificates/${certificate.image}`"
        :alt="`Certificado: ${certificate.title}`"
        sizes="640px md:480px lg:360px"
        loading="lazy"
        class="aspect-[4/3] w-full object-contain"
      />
      <span class="sr-only">Ver el certificado en tamaño completo (abre en otra pestaña)</span>
    </a>
    <figcaption class="mt-4">
      <p class="font-semibold">{{ certificate.title }}</p>
      <p class="text-sm text-muted">{{ certificate.issuer }}, {{ formatDay(certificate.date) }}</p>
    </figcaption>
  </figure>
</template>

<script setup lang="ts">
import type { CertificatesCollectionItem } from "@nuxt/content";

const props = defineProps<{ certificate: CertificatesCollectionItem }>();

const src = computed(() => publicPath(`certificates/${props.certificate.image}`));
</script>
