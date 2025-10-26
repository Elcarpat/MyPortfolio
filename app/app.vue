<script setup lang="ts">
const colorMode = useColorMode();
</script>

<template>
  <div :class="[colorMode.preference === 'dark' ? 'bg-background_black' : 'bg-background_white', 'min-h-screen']">
    <AppHeader />
    <NuxtPage />
    <AppFooter />
  </div>
</template>