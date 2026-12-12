<template>
  <section
    id="contacto"
    class="relative overflow-hidden border-t-2 border-ink bg-surface"
    aria-labelledby="contact-title"
  >
    <HomeContours :count="10" :cx="1180" :cy="560" :major-opacity="0.12" :minor-opacity="0.12" class="text-ink" />

    <div class="wrap relative pb-28 pt-24 md:pt-30">
      <h2 id="contact-title" class="flex items-center gap-2.5 text-[1.0625rem] font-normal text-muted">
        <span class="lot-marker bg-accent" aria-hidden="true"></span>
        {{ t("contact.title") }}
      </h2>
      <a
        :href="`mailto:${email}`"
        class="type-display mt-5 inline-block break-all text-[clamp(2.25rem,6.4vw,5.75rem)] leading-none underline decoration-accent decoration-4 underline-offset-[14px] transition-colors hover:text-accent-ink"
        style="font-stretch: 118%"
      >
        {{ email }}
      </a>
      <div class="mt-10 flex flex-wrap items-center gap-3">
        <button type="button" class="btn-ghost" data-test="copy-email" @click="copyEmail">
          <UiIcon :name="copied ? 'check' : 'copy'" :size="16" />
          {{ copied ? t("contact.copied") : t("contact.copy") }}
        </button>
        <NuxtLink :to="localePath('/cv')" class="btn-ghost">
          <UiIcon name="download" :size="16" /> {{ t("contact.cv") }}
        </NuxtLink>
        <span class="sr-only" aria-live="polite">{{ copied ? t("contact.copiedLive") : "" }}</span>
      </div>
      <ul class="mt-12 flex flex-wrap gap-x-8 gap-y-3 font-bold">
        <li v-for="link in links" :key="link.url">
          <a :href="link.url" target="_blank" rel="noopener noreferrer" class="link inline-flex items-center gap-2">
            <UiIcon :name="link.label.toLowerCase().includes('linkedin') ? 'linkedin' : 'github'" :size="18" />
            {{ link.label }}
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ email: string; links: { label: string; url: string }[] }>();

const { t } = useI18n();
const localePath = useLocalePath();

const copied = ref(false);
let timer: ReturnType<typeof setTimeout> | undefined;

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(props.email);
  } catch {
    return; // Sin permiso de portapapeles: el enlace mailto sigue disponible.
  }
  copied.value = true;
  clearTimeout(timer);
  timer = setTimeout(() => (copied.value = false), 2500);
};

onBeforeUnmount(() => clearTimeout(timer));
</script>
