<script setup lang="ts">
const route = useRoute();
const { getProjectById } = useProjects();

const projectId = computed(() => parseInt(route.params.id as string));
const project = computed(() => getProjectById(projectId.value));


if (!project.value) {
  navigateTo('/');
}
</script>

<template>
        <main v-if="project" class="py-12">
            <div class="mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
                <NuxtLink 
                    to="/#projets" 
                    class="inline-flex items-center gap-2 text-secondary hover:text-accent/80 mb-8 transition"
                >
                    ← Retour aux projets
                </NuxtLink>
                <div v-if="project.image" class="rounded-lg overflow-hidden shadow-lg h-auto w-auto mb-8">
                    <img 
                        :src="project.image" 
                        :alt="project.title"
                        class="object-containt"
                        @error="(e) => { const target = e.target as HTMLImageElement; target.style.display = 'none'; }"
                    />
                </div>
                <div class="bg-secondary rounded-lg p-8 shadow-lg mb-8">
                    <h1 class="text-accent text-4xl sm:text-5xl font-bold mb-4">{{ project.title }}</h1>
                    <div class="flex flex-wrap gap-2 mb-6">
                        <span 
                            v-for="tech in project.technologies" 
                            :key="tech"
                            class="bg-accent text-background_black text-sm px-4 py-2 rounded-full font-semibold"
                        >
                            {{ tech }}
                        </span>
                    </div>

                    <p class="text-text_bio text-lg leading-relaxed mb-6">
                        {{ project.description }}
                    </p>
                    <div class="flex flex-wrap gap-4">
                        <a 
                            v-if="project.githubLink"
                            :href="project.githubLink" 
                            target="_blank"
                            class="inline-flex items-center gap-2 bg-accent text-background_black px-6 py-3 rounded-lg hover:bg-accent/90 transition font-semibold"
                        >
                            <LucideGithub :size="20" />
                            GitHub
                        </a>
                        <a 
                            v-if="project.liveLink"
                            :href="project.liveLink" 
                            target="_blank"
                            class="inline-flex items-center gap-2 bg-background_black border-2 border-accent text-accent px-6 py-3 rounded-lg hover:bg-accent hover:text-background_black transition font-semibold"
                        >
                            Voir le site →
                        </a>
                    </div>
                </div>
                <div class="bg-secondary rounded-lg p-8 shadow-lg">
                    <h1 class="text-accent text-2xl font-bold mb-4">Informations</h1>
                    <div class="flex justify-between mb-2 border-b border-text_bio pb-2 text-text_bio font-bold">
                        <strong>Durée :</strong>
                        <span>{{ project.durée }}</span>
                    </div>
                    <div class="flex justify-between text-text_bio font-bold">
                        <strong>Date :</strong>
                        <span>{{ project.date }}</span>
                    </div>
                </div>

            </div>
        </main>
</template>