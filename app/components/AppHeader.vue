<script setup lang="ts">
const nav = [
    { label: "A propos", to: "/#about"},
    { label: "Projets", to: "/#projets"},
    { label: "Contact", to: "/#contact"},
];

const colorMode = useColorMode();

const toggleTheme = () => {
  colorMode.preference = colorMode.preference === 'dark' ? 'light' : 'dark';
};
</script>

<template>
  <div class="p-4 h-auto w-auto text-secondary border-b border-secondary">
    <nav class="mx-auto flex flex-col md:flex-row justify-between items-center">
        <NuxtLink to="/" class="text-2xl md:text-3xl lg:text-4xl font-oi">Edgar</NuxtLink>
        <ul class="flex gap-6 items-center">
            <li v-for="item in nav" :key="item.to">
                <NuxtLink :to="item.to" class="hover:underline text-sm md:text-base">
                    {{ item.label }}
                </NuxtLink>
            </li>
            <li>
                <button 
                    @click="toggleTheme" 
                    class="p-2 rounded-lg hover:bg-accent/10 transition-colors"
                    :aria-label="colorMode.preference === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
                >
                    <LucideSun v-if="colorMode.preference === 'dark'" :size="20" />
                    <LucideMoon v-else :size="20" />
                </button>
            </li>
        </ul>
    </nav>
  </div>
</template>