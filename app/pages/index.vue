<template>
  <div v-if="profile">
    <HomeHero :profile="profile" />
    <HomeSkills v-if="skills?.length" :skills="skills" />
    <HomeExperience v-if="experience?.length" :experience="experience" />
    <HomeProjects :projects="featuredProjects" />
    <HomeCertificates v-if="certificates?.length" :certificates="certificates" />
    <HomeBackground :profile="profile" />
    <HomeContact :email="profile.email" :linkedin="linkedin" />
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
const linkedin = computed(
  () => profile.value?.links.find((link) => link.label === "LinkedIn")?.url
);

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
