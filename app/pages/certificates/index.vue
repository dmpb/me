<template>
  <div>
    <UiPageHero
      title="Certificados"
      description="Cursos y rutas de formación que he completado. Haz clic en un certificado para verlo completo."
    />
    <section class="py-12 md:py-16" aria-label="Lista de certificados">
      <div class="wrap grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        <CertificateCard
          v-for="certificate in certificates"
          :key="certificate.id"
          :certificate="certificate"
        />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { data: certificates } = await useCertificates();

useSiteSeo({
  title: "Certificados - Daniel Ponce",
  description:
    "Certificados de formación de Daniel Ponce en desarrollo frontend con Vue.js, backend con PHP, WordPress y gestión de negocios.",
});
</script>
