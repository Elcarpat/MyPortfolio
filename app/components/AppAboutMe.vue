<script setup lang="ts">
import { ref } from 'vue';

const profileImage = ref<string>('/profile_picture.png');
const imageAlt = ref<string>('Profile picture');

const bioParagraphs = ref<string[]>([
    "Étudiant en Pré-Master à EPITECH Strasbourg, attiré par le domaine de la cybersécurité et les nouvelles technologies. Curieux et rigoureux, j'aime comprendre les systèmes informatiques dans leur globalité afin d'en renforcer la sécurité. Mes expériences variées, allant du bénévolat sportif à l'entretien industriel, m'ont permis de développer un sens de l'organisation, une capacité adaptation et un esprit d'équipe. Grâce à ma formation en programmation (C, HTML, CSS, JavaScript, PHP), je possède une base technique que je souhaite approfondir au sein d'une alternance en cybersécurité. Motivé et déterminé, je suis prêt à mettre mes compétences au service d'un projet innovant dans le domaine de la sécurité informatique."
]);

const skills = ref([
    { 
        category: "Programmation", 
        items: [
            { name: "C", icon: "devicon-c-plain" },
            { name: "JavaScript", icon: "devicon-javascript-plain" },
            { name: "PHP", icon: "devicon-php-plain" },
            { name: "TypeScript", icon: "devicon-typescript-plain" },
            { name: "Java", icon: "devicon-java-plain"},
            { name: "Python", icon: "devicon-python-plain" },
            { name: "Node.js", icon: "devicon-nodejs-plain" },
            { name: "Express.js", icon: "devicon-express-original" },
            { name: "React", icon: "devicon-react-original" },
            { name: "Next.js", icon: "devicon-nextjs-plain" },
            { name: "Vue.js", icon: "devicon-vuejs-plain" },
            { name: "Nuxt.js", icon: "devicon-nuxtjs-plain" }          
        ]
    },
    { 
        category: "Outils", 
        items: [
            { name: "Git", icon: "devicon-git-plain" },
            { name: "Linux", icon: "devicon-linux-plain " },
            { name: "VS Code", icon: "devicon-vscode-plain" },
            { name: "Docker", icon: "devicon-docker-plain" }
        ]
    },
]);

</script>

<template>
    <section id="about" class="py-4 text-secondary scroll-mt-20">
        <div class="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <div class="flex flex-col md:flex-row gap-6 md:gap-8 lg:gap-12 justify-center items-center md:items-start">
                <div class="w-full sm:w-80 md:w-72 lg:w-96 flex-shrink-0">
                    <img :src="profileImage" :alt="imageAlt" class="object-contain rounded-lg w-full h-auto" />
                </div>
                <div class="bg-accent p-4 sm:p-6 rounded-lg shadow-md flex-1 h-fit my-auto w-full">
                    <p v-for="(paragraph, index) in bioParagraphs" :key="index" class="text-text_bio text-sm md:text-base mb-4 last:mb-0 leading-relaxed">
                    {{ paragraph }}
                    </p>
                </div>
            </div>
            <div id="skills" class="bg-secondary rounded-lg p-6 sm:p-8 mt-8">
                <h2 class="text-accent text-2xl sm:text-3xl font-bold mb-6 text-center">Compétences</h2>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div v-for="(skill, index) in skills" :key="index" class="bg-background_black rounded-lg p-4 shadow-md">
                        <h3 class="text-accent text-xl font-semibold mb-4 text-center">{{ skill.category }}</h3>
                        <div class="flex flex-wrap gap-4 justify-center">
                            <div v-for="(item, idx) in skill.items" :key="idx" class="flex flex-col items-center gap-2 group">
                                <i :class="item.icon" class="text-4xl transition-transform group-hover:scale-110"></i>
                                <span class="text-text_bio text-xs sm:text-sm text-center">{{ item.name }}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
