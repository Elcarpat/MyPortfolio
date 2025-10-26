<script setup lang="ts">
import { ref, onMounted } from 'vue';

const name = "Edgar Carpentier-Keitzl";
const displayedName = ref("");
const currentIndex = ref(0);

onMounted(() => {
  const interval = setInterval(() => {
    if (currentIndex.value < name.length) {
      displayedName.value += name[currentIndex.value];
      currentIndex.value++;
    } else {
      clearInterval(interval);
    }
  }, 100);
});
</script>

<template>
    <div class="font-oi text-center h-[85vh] flex justify-center items-center text-secondary font-[oi]">
        <p class="relative text-[10vw] md:text-[10vw] lg:text-[5vw] lg:px-25">
            {{ displayedName }}<span class="animate-pulse">|</span>
        </p>
    </div>
    <AppAboutMe />
    <AppProjects /> 
    <AppContact />
</template>