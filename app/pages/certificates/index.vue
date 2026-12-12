<template>
  <div>
    <UiPageHero
      title="Certificados"
      description="Certificados obtenidos en formación y especialización."
    />
    <section class="relative pb-16 pt-6 lg:pt-10">
      <div class="container relative mx-auto px-6">
        <div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          <CertificateCard
            v-for="certificate in certificates"
            :key="certificate.id"
            :certificate="certificate"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { data: certificates } = await useCertificates();

useHead({ title: "Certificados - Daniel Ponce" });
</script>
