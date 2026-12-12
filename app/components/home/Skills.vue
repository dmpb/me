<template>
  <section id="conocimientos" class="border-t border-rule bg-surface py-16 md:py-24" aria-labelledby="skills-title">
    <div class="wrap">
      <UiSectionHeading id="skills-title">Conocimientos</UiSectionHeading>
      <dl class="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="skill in skills" :key="skill.group" class="border-t border-rule pt-4">
          <dt class="font-bold" style="font-stretch: 110%">{{ skill.group }}</dt>
          <dd class="mt-2 text-muted">{{ skill.items.join(", ") }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { SkillsCollectionItem } from "@nuxt/content";

defineProps<{ skills: SkillsCollectionItem[] }>();
</script>
