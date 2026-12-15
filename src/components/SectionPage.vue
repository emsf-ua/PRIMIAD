<template>
  <ion-page>
    <ion-content :fullscreen="true">
      <main class="wrap">
        <header class="head">
          <span class="tag" :style="{ color: accent }">{{ tag }}</span>
          <h1 class="title">{{ title }}</h1>
        </header>

        <ul class="items">
          <li v-for="item in items" :key="item.label" class="item">
            <ion-icon :icon="item.icon" class="item__icon" aria-hidden="true" />
            <span class="item__label">{{ item.label }}</span>
            <span class="item__soon">Próximamente</span>
          </li>
        </ul>

        <!-- Volver abajo, al alcance del pulgar -->
        <button type="button" class="back" @click="goBack">
          <ion-icon :icon="arrowBack" aria-hidden="true" />
          Volver
        </button>
      </main>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonContent, IonIcon, IonPage, useIonRouter } from '@ionic/vue';
import { arrowBack } from 'ionicons/icons';

export interface SectionItem {
  icon: string;
  label: string;
}

defineProps<{
  tag: string;
  title: string;
  accent: string;
  items: SectionItem[];
}>();

const router = useIonRouter();

const goBack = () => {
  if (router.canGoBack()) router.back();
  else router.navigate('/home', 'back', 'replace');
};
</script>

<style scoped>
.wrap {
  box-sizing: border-box;
  height: 100%;
  max-width: 560px;
  margin: 0 auto;
  padding: calc(env(safe-area-inset-top) + 20px) 16px calc(env(safe-area-inset-bottom) + 16px);
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.tag {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.title {
  margin: 2px 0 0;
  color: var(--p-ink);
  font-family: Lora, Georgia, 'Times New Roman', serif;
  font-size: 1.4rem;
  font-weight: 700;
}

/* Barrita coral bajo el título, como en la portada de la presentación */
.title::after {
  content: '';
  display: block;
  width: 40px;
  height: 4px;
  margin-top: 10px;
  border-radius: 2px;
  background: var(--p-coral);
}

.items {
  flex: 1;
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 12px;
}

.item {
  display: flex;
  align-items: center;
  gap: 16px;
  min-height: 88px;
  padding: 16px 20px;
  border: 1px solid var(--p-border);
  border-radius: 20px;
  background: var(--p-card);
  color: var(--p-card-ink);
  font-size: 1.15rem;
  font-weight: 600;
}

.item__icon {
  flex-shrink: 0;
  font-size: 1.75rem;
  color: var(--p-teal-icon);
}

.item__label {
  flex: 1;
}

.item__soon {
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--p-muted);
}

.back {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 72px;
  border: 0;
  border-radius: 20px;
  background: var(--p-teal);
  color: #fff;
  font: inherit;
  font-size: 1.2rem;
  font-weight: 700;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.back:active {
  transform: scale(0.98);
}

.back:focus-visible {
  outline: 3px solid var(--p-coral);
  outline-offset: 2px;
}
</style>
