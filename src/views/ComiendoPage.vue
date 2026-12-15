<template>
  <section-page tag="Ingesta · Nutrición" title="¿Está comiendo bien?" accent="var(--p-teal-icon)" :items="items" />
</template>

<script setup lang="ts">
import { calendar, pulse, volumeHigh } from 'ionicons/icons';

import SectionPage from '@/components/SectionPage.vue';

const items = [
  { icon: volumeHigh, label: 'Audio al tragar (0:08)' },
  { icon: calendar, label: 'Pañales: día 1 · 2 · 3' },
  { icon: pulse, label: 'Señales antes / después' },
];
</script>
