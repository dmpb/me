<template>
  <div v-if="profile">
    <HomeHero :profile="profile" :companies="experience?.length ?? 0" :projects="featuredProjects" />
    <HomeProjects v-if="featuredProjects.length" :projects="featuredProjects" />
    <HomeExperience
      v-if="experience?.length"
      :experience="experience"
      :years="profile.yearsOfExperience"
      :achievement="profile.achievements[0]"
    />
    <HomeSkills v-if="skills?.length" :skills="skills" :education="profile.education" />
    <HomeContact :email="profile.email" :links="profile.links" />
  </div>
</template>

<script setup lang="ts">
const [{ data: profile }, { data: skills }, { data: experience }, { data: projects }] = await Promise.all([
  useProfile(),
  useSkills(),
  useExperience(),
  useProjects(),
]);

const featuredProjects = computed(() => (projects.value ?? []).filter((p) => p.featured));

const siteUrl = useRuntimeConfig().public.siteUrl;

useSiteSeo({
  title: "Daniel Ponce - Desarrollador Full Stack en Lima, Perú",
  description:
    "Desarrollador Full Stack con 5 años de experiencia en Laravel, Vue, React, Next.js y despliegue en AWS. Proyectos, experiencia y contacto.",
  type: "profile",
});

// Datos estructurados para buscadores (schema.org/Person).
useHead({
  script: [
    {
      type: "application/ld+json",
      innerHTML: computed(() => {
        const p = profile.value;
        if (!p) return "";
        const current = experience.value?.find((job) => !job.end);
        return JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: `${p.name} ${p.lastName}`,
          alternateName: "Daniel Ponce",
          jobTitle: p.role,
          description: p.summary,
          url: `${siteUrl}/`,
          image: `${siteUrl}/projects/avatar.png`,
          email: `mailto:${p.email}`,
          address: { "@type": "PostalAddress", addressLocality: "Lima", addressCountry: "PE" },
          sameAs: p.links.map((link) => link.url),
          worksFor: current
            ? { "@type": "Organization", name: current.company.split(" – ")[0] }
            : undefined,
          alumniOf: p.education.map((e) => ({ "@type": "EducationalOrganization", name: e.institution })),
          knowsAbout: (skills.value ?? []).flatMap((s) => s.items),
          award: p.achievements.map((a) => a.title),
        });
      }),
    },
  ],
});
</script>
