<template>
  <section-page tag="Agarre · Técnica" title="Me duele / Revisar agarre" accent="var(--p-coral)" :items="items" />
</template>

<script setup lang="ts">
import { bed, play, swapHorizontal } from 'ionicons/icons';

import SectionPage from '@/components/SectionPage.vue';

const items = [
  { icon: play, label: 'Vídeo agarre (0:30)' },
  { icon: swapHorizontal, label: 'Mal vs. bien' },
  { icon: bed, label: 'Posturas en cama' },
];
</script>
