# PRIMIAD · Apoyo visual inmediato para la lactancia

Web-app para madres primerizas ingresadas en planta durante los primeros días tras el parto. Da respuesta rápida, en un toque, a las dudas más frecuentes durante las tomas, también de noche y con una sola mano.

## Pruébala

Escanea el código con la cámara del móvil:

<p align="center">
  <img src="qr/qr-primiad.png" alt="Código QR de PRIMIAD" width="240" />
</p>

O abre directamente: **https://emsf-ua.github.io/PRIMIAD/**

No hace falta descargar nada, registrarse ni poner contraseñas.

---

## Manual de usuario

### 1. Entrar

1. Abre la cámara del móvil y apunta al código QR del tarjetón de la mesilla.
2. Toca el enlace que aparece en pantalla.
3. Se abre directamente la pantalla de inicio.

### 2. Pantalla de inicio: «¿Qué necesitas?»

Hay tres botones grandes en la parte baja de la pantalla, pensados para pulsarlos con el pulgar mientras sostienes al bebé con el otro brazo.

| Botón | Cuándo usarlo |
|---|---|
| ❤️ **Me duele** | Notas dolor durante la toma o crees que el bebé no se agarra bien. |
| 💧 **¿Está comiendo bien?** | Dudas de si el bebé está tomando suficiente leche. |
| 🏠 **Ayuda al salir del hospital** | Quieres saber a quién acudir cuando te den el alta. |

### 3. Las secciones

**Me duele / Revisar agarre**
- Vídeo corto (30 s) de cómo es un buen agarre, grabado desde tu punto de vista.
- Comparativa entre un agarre incorrecto y uno correcto.
- Posturas recomendadas para dar el pecho en la cama.

**¿Está comiendo bien?**
- Audio real de cómo suena el bebé al tragar.
- Guía de pañales según los días de vida (día 1, 2 y 3).
- Señales de que la toma va bien, antes y después.

**Ayuda al salir del hospital**
- Grupos de apoyo a la lactancia en Alicante.
- Matronas y asesoras de lactancia (IBCLC).
- Enlaces a e-lactancia y FEDALMA.

> **Nota:** esta es una versión de prueba (prototipo). Los contenidos de cada sección aparecen como «Próximamente» y se irán incorporando.

### 4. Volver al inicio

Pulsa el botón **Volver** que hay abajo del todo en cada sección.

### 5. Modo nocturno

Si tu móvil está en modo oscuro, PRIMIAD se muestra automáticamente con colores oscuros para no deslumbrar durante las tomas de noche. No tienes que activarlo.

### 6. Tenerla siempre a mano (opcional)

Puedes añadirla a la pantalla de inicio del móvil como si fuera una app:

- **iPhone (Safari):** botón Compartir → *Añadir a pantalla de inicio*.
- **Android (Chrome):** menú ⋮ → *Añadir a pantalla de inicio*.

### 7. Privacidad

PRIMIAD no pide ni guarda ningún dato personal: no hay registro, ni formularios, ni seguimiento.

> PRIMIAD es un apoyo informativo y no sustituye la atención del personal sanitario. Si tienes cualquier duda o preocupación, pulsa el timbre y consulta con tu matrona o enfermera.

---

## Para desarrolladores

Hecha con [Ionic](https://ionicframework.com/) + Vue 3.

```bash
npm install
npm run dev        # servidor local
npm run build      # compilación de producción
npm run test:unit  # tests unitarios
```

Cada push a `main` publica la web automáticamente en GitHub Pages (`.github/workflows/deploy.yml`).

Proyecto del Grupo 3 · PRIMIAD: Eva Sánchez, Carolina Collado, Ana Roncalés, Zahra El Mouna Merouane, Paula Miñano.
