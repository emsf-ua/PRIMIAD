<template>
  <ion-page>
    <ion-content :fullscreen="true">
      <main class="wrap">
        <header class="head">
          <span class="brand">PRIMIAD</span>
          <h1 class="title">¿Qué necesitas?</h1>
        </header>

        <nav class="options" aria-label="Opciones principales">
          <button
            v-for="opt in options"
            :key="opt.to"
            type="button"
            class="option"
            :class="{ 'option--primary': opt.primary }"
            @click="router.push(opt.to)"
          >
            <ion-icon :icon="opt.icon" class="option__icon" aria-hidden="true" />
            <span class="option__label">{{ opt.label }}</span>
          </button>
        </nav>
      </main>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonContent, IonIcon, IonPage, useIonRouter } from '@ionic/vue';
import { heart, home, water } from 'ionicons/icons';

const router = useIonRouter();

const options = [
  { label: 'Me duele', icon: heart, to: '/agarre', primary: true },
  { label: '¿Está comiendo bien?', icon: water, to: '/comiendo', primary: false },
  { label: 'Ayuda al salir del hospital', icon: home, to: '/alta', primary: false },
];
</script>

<style scoped>
/* Ocupa toda la pantalla: cabecera mínima arriba, botones grandes en la zona del pulgar */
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

.brand {
  color: var(--p-coral);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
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

.options {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 12px;
}

.option {
  flex: 1;
  max-height: 200px;
  min-height: 120px;
  display: flex;
  align-items: center;
  gap: 18px;
  width: 100%;
  padding: 20px 24px;
  border: 1px solid var(--p-border);
  border-radius: 24px;
  background: var(--p-card);
  color: var(--p-card-ink);
  font: inherit;
  font-size: 1.35rem;
  font-weight: 700;
  line-height: 1.25;
  text-align: left;
  cursor: pointer;
  transition: transform 0.12s ease;
  -webkit-tap-highlight-color: transparent;
}

.option:active {
  transform: scale(0.98);
}

.option:focus-visible {
  outline: 3px solid var(--p-coral);
  outline-offset: 2px;
}

.option--primary {
  background: var(--p-teal);
  border-color: var(--p-teal);
  color: #fff;
}

.option__icon {
  flex-shrink: 0;
  font-size: 2.25rem;
  color: var(--p-teal-icon);
}

.option--primary .option__icon {
  color: #fff;
}

/* Pantallas anchas: los 3 botones en fila */
@media (min-width: 900px) {
  .wrap {
    max-width: 960px;
    justify-content: center;
  }

  .options {
    flex: 0;
    flex-direction: row;
  }

  .option {
    flex: 1;
    min-height: 220px;
    flex-direction: column;
    align-items: flex-start;
    justify-content: space-between;
  }
}
</style>
