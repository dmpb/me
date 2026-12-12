<template>
  <section class="relative py-16 md:py-20" aria-labelledby="skills-title">
    <div class="container relative mx-auto px-6">
      <UiSectionHeading id="skills-title">Habilidades Técnicas</UiSectionHeading>
      <div class="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <UiCard v-for="skill in skills" :key="skill.group" class="p-6">
          <h3 class="mb-4 text-xl font-semibold text-blue-400">{{ skill.group }}</h3>
          <UiTagList :items="skill.items" />
        </UiCard>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { SkillsCollectionItem } from "@nuxt/content";

defineProps<{ skills: SkillsCollectionItem[] }>();
</script>
