<script setup lang="ts">
import { ref } from 'vue';

const email = ref('');
const message = ref('');
const isLoading = ref(false);
const feedbackMessage = ref('');
const feedbackType = ref<'success' | 'error' | ''>('');

const handleSubmit = async (e: Event) => {
  e.preventDefault();
  
  if (!email.value || !message.value) {
    feedbackMessage.value = 'Veuillez remplir tous les champs.';
    feedbackType.value = 'error';
    return;
  }

  isLoading.value = true;
  feedbackMessage.value = '';
  
  try {
    const mailtoLink = `mailto:edgar.carpentier-keitzl@epitech.eu?subject=${encodeURIComponent('Contact depuis le portfolio')}&body=${encodeURIComponent(`${message.value}`)}`;
    
    const anchor = document.createElement('a');
    anchor.href = mailtoLink;
    anchor.click();

    feedbackType.value ="success";
    
    setTimeout(() => {
      email.value = '';
      message.value = '';
      feedbackMessage.value = '';
    }, 3000);
  } catch (error) {
    feedbackType.value = 'error';
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
    <section id="contact" class="py-8 scroll-mt-20">
        <div class="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <div class="bg-secondary rounded-lg p-6 sm:p-8 mt-8 shadow-md">
                <h2 class="text-accent text-2xl sm:text-3xl font-bold text-center mb-6">Contactez-moi</h2>
                <div v-if="feedbackMessage" :class="[
                    'p-4 rounded-md mb-4 text-sm font-medium',
                    feedbackType === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                ]">
                    {{ feedbackMessage }}
                </div>

                <form @submit="handleSubmit" class="grid grid-cols-1 gap-5 py-2">
                    <div class="space-y-1">
                        <label for="email" class="block text-xl font-medium text-accent">Votre email</label>
                        <input
                            id="email"
                            v-model="email"
                            type="email"
                            name="email"
                            required
                            placeholder="nom@example.com"
                            :disabled="isLoading"
                            class="w-full rounded-md bg-background_black border border-accent px-3 py-2 text-text_bio placeholder-text_bio focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition disabled:opacity-50 disabled:cursor-not-allowed"
                        />
                        <p class="text-sm text-accent">Nous ne partagerons jamais votre email.</p>
                    </div>
                    <div class="space-y-1">
                        <label for="message" class="block text-xl font-medium text-accent">Votre message</label>
                        <textarea
                            id="message"
                            v-model="message"
                            name="message"
                            required
                            rows="6"
                            placeholder="Écrivez votre message ici..."
                            :disabled="isLoading"
                            class="w-full rounded-md bg-background_black border border-accent px-3 py-2 text-text_bio placeholder-text_bio focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition disabled:opacity-50 disabled:cursor-not-allowed"
                        ></textarea>
                    </div>
                    <div class="flex justify-end">
                        <button 
                            type="submit" 
                            :disabled="isLoading"
                            class="inline-flex items-center gap-2 rounded-md bg-accent text-background_black font-semibold px-5 py-2.5 hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-60 disabled:cursor-not-allowed transition"
                        >
                            <span v-if="isLoading" class="inline-block w-4 h-4 border-2 border-background_black border-t-transparent rounded-full animate-spin"></span>
                            <span>{{ isLoading ? 'Envoi...' : 'Envoyer' }}</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </section>
</template>