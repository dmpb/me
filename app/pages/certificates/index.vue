<template>
  <div>
    <UiPageHero :title="t('certificates.title')" :description="t('certificates.description')" />
    <section class="py-12 md:py-16" :aria-label="t('certificates.listLabel')">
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
const { t } = useI18n();
const { data: certificates } = await useCertificates();

useSiteSeo({
  title: t("certificates.seoTitle"),
  description: t("certificates.seoDescription"),
});
</script>
