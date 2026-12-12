<template>
  <section class="border-t border-rule py-16 md:py-24" aria-labelledby="background-title">
    <div class="wrap">
      <h2 id="background-title" class="sr-only">Logros, formación y certificados</h2>
      <div class="grid gap-12 md:grid-cols-3">
        <div>
          <h3 class="section-title !text-[1.563rem]">Logros</h3>
          <ul class="mt-6 space-y-4">
            <li v-for="item in profile.achievements" :key="item.title">
              <p class="font-semibold">{{ item.title }}</p>
              <p v-if="item.detail" class="text-muted">{{ item.detail }}</p>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="section-title !text-[1.563rem]">Formación</h3>
          <ul class="mt-6 space-y-4">
            <li v-for="item in profile.education" :key="item.title">
              <p class="font-semibold">{{ item.title }}</p>
              <p class="text-muted">
                {{ item.institution }}, {{ item.location }}. {{ formatMonth(item.date) }}
              </p>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="section-title !text-[1.563rem]">Certificados</h3>
          <ul class="mt-6 space-y-4">
            <li v-for="item in certificates" :key="item.id">
              <p class="font-semibold">{{ item.title }}</p>
              <p class="text-muted">{{ item.issuer }}, {{ formatDay(item.date) }}</p>
            </li>
          </ul>
          <NuxtLink to="/certificates" class="link mt-6 inline-block font-medium">
            Ver todos los certificados
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { CertificatesCollectionItem, ProfileCollectionItem } from "@nuxt/content";

defineProps<{ profile: ProfileCollectionItem; certificates: CertificatesCollectionItem[] }>();
</script>
