<template>
  <section class="relative overflow-hidden" aria-labelledby="hero-title">
    <div class="hero-overlay absolute inset-0 backdrop-blur-3xl"></div>
    <div class="container relative mx-auto px-6 pb-16 pt-10 md:py-20">
      <div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div class="space-y-6">
          <p
            v-if="profile.available"
            class="inline-flex items-center rounded-full bg-linear-to-r from-blue-500 to-gray-600 px-4 py-2 text-sm font-medium text-white"
          >
            <span class="mr-2 h-2 w-2 rounded-full bg-white"></span>
            Disponible para proyectos
          </p>
          <h1
            id="hero-title"
            class="text-5xl font-bold leading-tight text-white lg:text-6xl xl:text-7xl"
          >
            {{ profile.name }}
            <span
              class="name-animate block bg-linear-to-r from-blue-400 via-purple-500 to-gray-600 bg-clip-text text-transparent"
            >
              {{ profile.lastName }}
            </span>
          </h1>
          <p class="text-2xl font-medium text-blue-400">{{ profile.role }}</p>
          <p class="text-xl leading-relaxed text-gray-300">{{ profile.summary }}</p>

          <ul class="mt-6 grid grid-cols-1 gap-4 text-gray-300 md:grid-cols-2">
            <li>{{ profile.location }}</li>
            <li>
              <a :href="`mailto:${profile.email}`" class="hover:text-blue-300">
                {{ profile.email }}
              </a>
            </li>
            <li v-for="link in profile.links" :key="link.url">
              <a
                :href="link.url"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-blue-300"
              >
                {{ link.url.replace(/^https?:\/\/(www\.)?/, "") }}
              </a>
            </li>
          </ul>
        </div>

        <div class="relative">
          <div
            class="absolute inset-0 rotate-6 transform rounded-3xl bg-linear-to-r from-blue-500 to-gray-600"
          ></div>
          <div class="relative rounded-3xl bg-linear-to-r from-blue-500 to-gray-600 p-1">
            <div class="surface-deep rounded-3xl p-8">
              <img
                :src="publicPath('projects/profile-image.png')"
                :alt="`Foto de ${profile.name} ${profile.lastName}`"
                class="h-auto w-full rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ProfileCollectionItem } from "@nuxt/content";

defineProps<{ profile: ProfileCollectionItem }>();
</script>

<style scoped>
.name-animate {
  background-size: 300% 300%;
  animation: name-gradient 6s ease-in-out infinite;
}

@keyframes name-gradient {
  0%,
  100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}
</style>
