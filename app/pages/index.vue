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

useHead({
  title: "Daniel Ponce - Desarrollador Full Stack",
  meta: [
    {
      name: "description",
      content:
        "Daniel Marcelo Espinoza Ponce, desarrollador Full Stack con 5 años de experiencia en Laravel, Vue, React y Next.js.",
    },
  ],
});
</script>
