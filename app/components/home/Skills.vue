<template>
  <section id="conocimientos" class="wrap pb-24 pt-8" aria-labelledby="skills-title">
    <h2 id="skills-title" class="section-title mb-8 mt-8">{{ t("skills.title") }}</h2>

    <dl class="grid gap-x-10 border-t border-rule sm:grid-cols-2 lg:grid-cols-3">
      <div v-for="skill in skills" :key="skill.group" class="border-b border-rule py-5">
        <dt class="font-semibold">{{ skill.group }}</dt>
        <dd class="meta mt-1.5 leading-[1.8]">{{ skill.items.join(" · ") }}</dd>
      </div>
    </dl>

    <p class="mt-6 text-[0.9375rem] text-muted">
      <template v-for="item in education" :key="item.title">
        {{ t("skills.education", { title: item.title, institution: item.institution, year: item.date.slice(0, 4) }) }}{{ " " }}
      </template>
      <NuxtLink :to="localePath('/certificates')" class="link text-ink">{{ t("skills.certificates") }}</NuxtLink>
    </p>
  </section>
</template>

<script setup lang="ts">
import type { ProfileCollectionItem, SkillsCollectionItem } from "@nuxt/content";

defineProps<{ skills: SkillsCollectionItem[]; education: ProfileCollectionItem["education"] }>();

const { t } = useI18n();
const localePath = useLocalePath();
</script>
