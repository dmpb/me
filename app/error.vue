<template>
  <NuxtLayout>
    <section class="bg-band text-band-ink">
      <div class="wrap py-20 md:py-28">
        <p class="text-band-muted">{{ t("error.label", { code: error.statusCode }) }}</p>
        <h1 class="type-display mt-3 text-[2.441rem] md:text-[3.815rem]">{{ title }}</h1>
        <p class="mt-5 max-w-[52ch] text-lg text-band-muted">{{ description }}</p>
        <button type="button" class="btn-primary mt-8" @click="clearError({ redirect: localePath('/') })">
          {{ t("error.back") }}
        </button>
      </div>
    </section>
  </NuxtLayout>
</template>

<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{ error: NuxtError }>();

const { t } = useI18n();
const localePath = useLocalePath();

const isNotFound = computed(() => props.error.statusCode === 404);
const title = computed(() => t(isNotFound.value ? "error.notFoundTitle" : "error.title"));
const description = computed(() => t(isNotFound.value ? "error.notFoundText" : "error.text"));

useHead({
  title: `${props.error.statusCode} - Daniel Ponce`,
  meta: [{ name: "robots", content: "noindex" }],
});
</script>
