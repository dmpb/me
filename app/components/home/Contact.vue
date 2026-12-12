<template>
  <section id="contacto" class="bg-band py-16 text-band-ink md:py-24" aria-labelledby="contact-title">
    <div class="wrap">
      <h2 id="contact-title" class="text-lg text-band-muted">
        ¿Tienes un proyecto o una vacante? Escríbeme.
      </h2>
      <a
        :href="`mailto:${email}`"
        class="type-display mt-4 inline-block break-all text-[1.953rem] underline decoration-accent decoration-4 underline-offset-8 transition-colors hover:text-accent md:text-[3.052rem]"
      >
        {{ email }}
      </a>
      <ul class="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-medium">
        <li v-for="link in links" :key="link.url">
          <a
            :href="link.url"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 text-band-muted transition-colors hover:text-band-ink"
          >
            <UiIcon :name="link.label.toLowerCase().includes('linkedin') ? 'linkedin' : 'github'" :size="18" />
            {{ link.label }}
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ email: string; links: { label: string; url: string }[] }>();
</script>
