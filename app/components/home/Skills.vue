<template>
  <section id="conocimientos" class="wrap py-20 md:py-30" aria-labelledby="skills-title">
    <h2 id="skills-title" class="type-display plan-title mb-14">Leyenda técnica</h2>

    <dl class="grid border-l border-t-2 border-l-rule border-t-ink sm:grid-cols-2 lg:grid-cols-3">
      <div v-for="skill in skills" :key="skill.group" class="border-b border-r border-rule px-7 py-6">
        <dt class="flex items-center gap-2.5 text-lg font-bold" style="font-stretch: 112%">
          <span class="h-[3px] w-3.5 bg-accent" aria-hidden="true"></span>
          {{ skill.group }}
        </dt>
        <dd class="mt-2.5 text-[0.9375rem] text-muted">{{ skill.items.join(", ") }}</dd>
      </div>
    </dl>

    <p class="mt-8 text-[0.9375rem] text-muted">
      <template v-for="item in education" :key="item.title">
        Formación: {{ item.title }}, {{ item.institution }} ({{ item.date.slice(0, 4) }}).
      </template>
      <NuxtLink to="/certificates" class="link font-semibold text-ink">Ver certificados</NuxtLink>
    </p>
  </section>
</template>

<script setup lang="ts">
import type { ProfileCollectionItem, SkillsCollectionItem } from "@nuxt/content";

defineProps<{ skills: SkillsCollectionItem[]; education: ProfileCollectionItem["education"] }>();
</script>
