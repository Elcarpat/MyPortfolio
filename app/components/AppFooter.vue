<script setup lang="ts">
</script>

<template>
    <div class="p-4 text-secondary border-t border-secondary">
        <nav class="container mx-auto flex justify-center items-center mb-4">
            <ul class="flex flex-row gap-6 justify-center items-center">
                <li><NuxtLink to="https://www.linkedin.com/in/edgar-carpentier-keitzl/"><LucideLinkedin :size="32" /></NuxtLink></li>
                <li><NuxtLink to="https://github.com/Elcarpat"><LucideGithub :size="32" /></NuxtLink></li>
            </ul>
        </nav>
        <p class="text-center text-sm md:text-base">© 2023 Edgar Carpentier-Keitzl. All rights reserved.</p>
    </div>
</template>