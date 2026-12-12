<template>
  <section id="contacto" class="wrap" aria-labelledby="contact-title">
    <div class="flex flex-wrap items-end justify-between gap-8 border-t border-ink pb-16 pt-18">
      <div>
        <h2 id="contact-title" class="mb-3 font-normal text-muted">{{ t("contact.title") }}</h2>
        <div class="flex flex-wrap items-center gap-5">
          <a
            :href="`mailto:${email}`"
            class="link break-all text-[clamp(1.75rem,5vw,2.5rem)] font-semibold leading-tight tracking-tight"
          >
            {{ email }}
          </a>
          <button
            type="button"
            class="btn min-h-11 border border-rule bg-surface px-3.5 py-2.5 font-mono text-[0.8125rem] font-normal"
            data-test="copy-email"
            @click="copyEmail"
          >
            <UiIcon :name="copied ? 'check' : 'copy'" :size="14" />
            {{ copied ? t("contact.copied") : t("contact.copy") }}
          </button>
          <span class="sr-only" aria-live="polite">{{ copied ? t("contact.copiedLive") : "" }}</span>
        </div>
      </div>
      <ul class="flex flex-wrap gap-6 text-[0.9375rem]">
        <li v-for="link in links" :key="link.url">
          <a :href="link.url" target="_blank" rel="noopener noreferrer" class="link">{{ link.label }}</a>
        </li>
        <li>
          <NuxtLink :to="localePath('/cv')" class="link">{{ t("contact.cv") }}</NuxtLink>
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
