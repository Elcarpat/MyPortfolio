<script setup lang="ts">
const { projects } = useProjects();
</script>

<template>
  <section id="projets" class="py-8 text-secondary scroll-mt-20">
    <div class="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
      <h2 class="text-3xl sm:text-4xl font-bold mb-8 text-center">Mes Projets</h2>
      
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <article 
          v-for="project in projects" 
          :key="project.id"
          class="bg-accent rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
        > 
          <div class="p-6">
            <h3 class="text-secondary text-2xl text-center font-bold mb-3">{{ project.title }}</h3>
            <div class="w-full h-48 mb-3 flex items-center justify-center bg-background_black rounded-lg overflow-hidden">
              <img :src="project.image" alt="" class="w-full h-full object-cover">
            </div>
            <div class="flex flex-wrap gap-2 mb-4 justify-center">
              <span 
                v-for="tech in project.technologies" 
                :key="tech"
                class="bg-background_black text-text_bio text-xs px-3 py-1 rounded-full"
              >
                {{ tech }}
              </span>
            </div>
            
            <div class="flex justify-center">
              <NuxtLink
                :to="project.link"
                class="inline-block bg-secondary text-accent px-4 py-2 rounded-lg hover:bg-opacity-90 transition-colors duration-200 text-sm font-semibold"
              >
                Voir le projet →
              </NuxtLink>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>