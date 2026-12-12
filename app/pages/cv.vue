<template>
  <div v-if="profile" class="cv-page py-10 md:py-14">
    <div class="wrap">
      <div class="mb-6 flex flex-wrap items-center justify-between gap-4 print:hidden">
        <p class="max-w-[60ch] text-[0.9375rem] text-muted">
          {{ t("cv.intro") }}
        </p>
        <button type="button" class="btn-primary" data-test="print" @click="print">
          <UiIcon name="download" :size="16" /> {{ t("cv.download") }}
        </button>
      </div>

      <article class="cv-sheet border border-rule bg-surface print:border-0">
        <header class="bg-band px-8 py-8 text-band-ink md:px-10">
          <h1 class="type-display text-[2.25rem] leading-none md:text-[2.75rem]">
            {{ profile.name }} {{ profile.lastName }}
          </h1>
          <p class="mt-3 text-lg font-semibold">{{ profile.role }}</p>
          <p class="mt-3 max-w-[72ch] text-[0.9375rem] text-band-muted">{{ profile.summary }}</p>
        </header>

        <div class="grid md:grid-cols-[15rem_minmax(0,1fr)] print:grid-cols-[13.5rem_minmax(0,1fr)]">
          <aside class="cv-aside flex flex-col gap-7 border-rule bg-paper px-8 py-8 md:border-r md:px-7">
            <section aria-labelledby="cv-contact">
              <h2 id="cv-contact" class="cv-heading">{{ t("cv.contact") }}</h2>
              <ul class="mt-3 flex flex-col gap-1.5 text-sm">
                <li><a :href="`mailto:${profile.email}`" class="break-all">{{ profile.email }}</a></li>
                <li v-for="link in profile.links" :key="link.url">
                  <a :href="link.url" class="break-all">{{ bare(link.url) }}</a>
                </li>
                <li><a :href="homeUrl" class="break-all">{{ bare(homeUrl) }}</a></li>
                <li class="text-muted">
                  {{ profile.location }}<template v-if="profile.availability"> · {{ profile.availability }}</template>
                </li>
              </ul>
            </section>

            <section aria-labelledby="cv-skills">
              <h2 id="cv-skills" class="cv-heading">{{ t("cv.skills") }}</h2>
              <dl class="mt-3 flex flex-col gap-3 text-sm">
                <div v-for="skill in skills" :key="skill.group">
                  <dt class="font-bold">{{ skill.group }}</dt>
                  <dd class="text-muted">{{ skill.items.join(", ") }}</dd>
                </div>
              </dl>
            </section>

            <section aria-labelledby="cv-education">
              <h2 id="cv-education" class="cv-heading">{{ t("cv.education") }}</h2>
              <ul class="mt-3 flex flex-col gap-2 text-sm">
                <li v-for="item in profile.education" :key="item.title">
                  <span class="font-bold">{{ item.title }}</span><br />
                  <span class="text-muted">{{ item.institution }} · {{ formatMonth(item.date, locale) }}</span>
                </li>
                <li v-for="cert in certificates" :key="cert.id">
                  <span class="font-bold">{{ cert.title }}</span><br />
                  <span class="text-muted">{{ cert.issuer }} · {{ formatMonth(cert.date.slice(0, 7), locale) }}</span>
                </li>
              </ul>
            </section>

            <section v-if="profile.achievements.length" aria-labelledby="cv-achievements">
              <h2 id="cv-achievements" class="cv-heading">{{ t("cv.achievements") }}</h2>
              <ul class="mt-3 flex flex-col gap-1.5 text-sm">
                <li v-for="item in profile.achievements" :key="item.title">
                  {{ item.title }}<template v-if="item.detail"> · {{ item.detail }}</template>
                </li>
              </ul>
            </section>
          </aside>

          <div class="flex flex-col gap-8 px-8 py-8 md:px-10">
            <section aria-labelledby="cv-experience">
              <h2 id="cv-experience" class="cv-heading">{{ t("cv.experience") }}</h2>
              <ol class="mt-4 flex flex-col gap-6">
                <li v-for="job in experience" :key="job.id" class="cv-block">
                  <div class="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 class="font-bold" style="font-stretch: 110%">{{ job.company }}</h3>
                    <p class="text-sm tabular-nums text-muted">{{ formatPeriod(job.start, job.end, locale) }}</p>
                  </div>
                  <p class="text-sm text-muted">
                    {{ job.role }}<template v-if="job.mode"> · {{ job.mode }}</template>
                  </p>
                  <ul class="cv-list mt-2 text-sm">
                    <li v-for="item in job.highlights" :key="item">{{ item }}</li>
                  </ul>
                </li>
              </ol>
            </section>

            <section v-if="featured.length" aria-labelledby="cv-projects">
              <h2 id="cv-projects" class="cv-heading">{{ t("cv.projects") }}</h2>
              <ul class="mt-4 flex flex-col gap-4">
                <li v-for="project in featured" :key="project.slug" class="cv-block text-sm">
                  <h3 class="text-base font-bold" style="font-stretch: 110%">
                    {{ project.title }}<template v-if="project.year">
                      <span class="font-normal text-muted"> · {{ project.year }}</span></template>
                  </h3>
                  <p>{{ project.description }}</p>
                  <p v-if="project.stack.length" class="text-muted">{{ project.stack.join(", ") }}</p>
                  <a :href="projectUrl(project)" class="break-all text-muted">{{ bare(projectUrl(project)) }}</a>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ProjectsCollectionItem } from "@nuxt/content";

const [{ data: profile }, { data: experience }, { data: skills }, { data: projects }, { data: certificates }] =
  await Promise.all([
    useProfile(),
    useExperience(),
    useSkills(),
    useProjects(),
    useCertificates({ featured: true }),
  ]);

const { t, locale } = useI18n();
const localePath = useLocalePath();
const siteUrl = useRuntimeConfig().public.siteUrl.replace(/\/$/, "");
const homeUrl = computed(() => `${siteUrl}${localePath("/")}`.replace(/\/?$/, "/"));

const featured = computed(() => (projects.value ?? []).filter((p) => p.featured && !p.archived));

/** "https://github.com/dmpb/" → "github.com/dmpb" */
const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

// En papel no hay clic: se muestra la demo, el código o, si no hay ninguno, la página del proyecto.
const projectUrl = (project: ProjectsCollectionItem) =>
  project.demo ?? project.repo ?? `${siteUrl}${localePath(`/projects/${project.slug}`)}/`;

const print = () => window.print();

useSiteSeo({
  title: t("cv.seoTitle"),
  description: t("cv.seoDescription"),
});
</script>

<style scoped>
.cv-heading {
  font-size: 0.8125rem;
  font-weight: 800;
  font-stretch: 118%;
  color: var(--ink);
  padding-bottom: 0.375rem;
  border-bottom: 2px solid var(--ink);
}

.cv-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}
.cv-list li {
  position: relative;
  padding-left: 1rem;
}
.cv-list li::before {
  content: "";
  position: absolute;
  left: 0.125rem;
  top: 0.55em;
  width: 0.375rem;
  height: 0.375rem;
  border: 1.5px solid var(--accent-ink);
  transform: rotate(45deg);
}

@media print {
  .cv-page {
    padding: 0;
  }
  .cv-page :deep(.wrap) {
    max-width: none;
    padding: 0;
  }
  .cv-block {
    break-inside: avoid;
  }
  a {
    text-decoration: none;
  }
}
</style>
