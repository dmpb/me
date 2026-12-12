<template>
  <div v-if="profile">
    <HomeHero :profile="profile" />
    <HomeClients v-if="profile.clients.length" :clients="profile.clients" />
    <HomeExperience v-if="experience?.length" :experience="experience" />
    <HomeProjects v-if="featuredProjects.length" :projects="featuredProjects" />
    <HomeSkills v-if="skills?.length" :skills="skills" />
    <HomeBackground :profile="profile" :certificates="certificates ?? []" />
    <HomeContact :email="profile.email" :links="profile.links" />
  </div>
</template>

<script setup lang="ts">
const [{ data: profile }, { data: skills }, { data: experience }, { data: projects }, { data: certificates }] =
  await Promise.all([
    useProfile(),
    useSkills(),
    useExperience(),
    useProjects(),
    useCertificates({ featured: true }),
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
          image: `${siteUrl}/projects/profile-image.png`,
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
