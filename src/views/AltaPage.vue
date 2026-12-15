<template>
  <section-page
    tag="Alta · Continuidad"
    title="Ayuda al salir del hospital"
    accent="var(--p-teal-icon)"
    :items="items"
  />
</template>

<script setup lang="ts">
import { link, medkit, people } from 'ionicons/icons';

import SectionPage from '@/components/SectionPage.vue';

const items = [
  { icon: people, label: 'Grupos locales de Alicante' },
  { icon: medkit, label: 'Matronas e IBCLC' },
  { icon: link, label: 'e-lactancia · FEDALMA' },
];
</script>
