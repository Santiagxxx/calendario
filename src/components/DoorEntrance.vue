<script setup>
import { ref } from 'vue'
import { ADVENT_CONFIG } from '../data/days'

const emit = defineEmits(['opening', 'enter'])

const isOpening = ref(false)
const isZooming = ref(false)

function handleEnter() {
  if (isOpening.value) return
  isOpening.value = true
  emit('opening')

  // Paso 1: la puerta se abre en 3D revelando la luz cálida interior
  // Paso 2: la cámara hace zoom hacia adentro y muestra el tablero
  window.setTimeout(() => {
    isZooming.value = true
  }, 620)

  window.setTimeout(() => {
    emit('enter')
  }, 1350)
}
</script>

<template>
  <section
    class="entrance-scene"
    :class="{ 'is-opening': isOpening, 'is-zooming': isZooming }"
    aria-label="Entrada del calendario de adviento"
  >
    <!-- Encabezado poético sobre la puerta -->
    <header class="entrance-header">
      <p class="eyebrow">Diciembre · {{ ADVENT_CONFIG.targetYear }}</p>
      <h1 class="font-display title">{{ ADVENT_CONFIG.coupleTitle }}</h1>
      <p class="subtitle">{{ ADVENT_CONFIG.doorSubtitle }}</p>
    </header>

    <!-- Escena arquitectónica de la puerta navideña -->
    <div class="porch-stage">
      <!-- Luces cálidas de guirnalda superior -->
      <div class="fairy-lights" aria-hidden="true">
        <span
          v-for="n in 11"
          :key="n"
          class="bulb"
          :class="{ 'is-rose': n % 3 === 0, 'is-emerald': n % 4 === 0 }"
          :style="{ animationDelay: `${n * 0.22}s` }"
        />
      </div>

      <!-- Faroles laterales -->
      <div class="lantern lantern-left" aria-hidden="true">
        <div class="lantern-cap" />
        <div class="lantern-glass">
          <span class="lantern-flame" />
        </div>
      </div>

      <div class="lantern lantern-right" aria-hidden="true">
        <div class="lantern-cap" />
        <div class="lantern-glass">
          <span class="lantern-flame" />
        </div>
      </div>

      <!-- Marco de la puerta + interior iluminado -->
      <div class="door-arch">
        <!-- Guirnalda de pino alrededor del marco -->
        <div class="garland garland-top" aria-hidden="true">
          <span v-for="b in 7" :key="b" class="berry" />
        </div>

        <!-- Interior cálido que se ve cuando la puerta gira -->
        <div class="interior-glow" aria-hidden="true">
          <div class="interior-tree-glow" />
          <div class="interior-sparkles">
            <span class="heart-float">♥</span>
          </div>
          <p class="font-display interior-text">Bienvenido a nuestro diciembre…</p>
        </div>

        <!-- Hoja móvil de la puerta (botón interactivo accesible) -->
        <button
          type="button"
          class="christmas-door"
          :disabled="isOpening"
          aria-label="Abrir la puerta navideña y entrar al calendario"
          @click="handleEnter"
        >
          <!-- Molduras superiores -->
          <div class="door-panel-top">
            <!-- Corona navideña con lazo y corazón dorado -->
            <div class="wreath" aria-hidden="true">
              <div class="wreath-ring" />
              <span class="wreath-berry b1" />
              <span class="wreath-berry b2" />
              <span class="wreath-berry b3" />
              <span class="wreath-berry b4" />
              <span class="wreath-berry b5" />
              <span class="wreath-berry b6" />
              <div class="wreath-bow">
                <span class="bow-loop left" />
                <span class="bow-loop right" />
                <span class="bow-knot" />
                <span class="bow-tail left" />
                <span class="bow-tail right" />
              </div>
              <span class="wreath-heart" title="Amor">♥</span>
            </div>
          </div>

          <!-- Plaquita dedicatoria -->
          <div class="door-plaque">
            <span class="font-display">{{ ADVENT_CONFIG.doorPlaque }}</span>
          </div>

          <!-- Molduras inferiores -->
          <div class="door-panels-bottom" aria-hidden="true">
            <div class="wood-inset" />
            <div class="wood-inset" />
          </div>

          <!-- Picaporte dorado -->
          <div class="door-handle" aria-hidden="true">
            <span class="handle-plate" />
            <span class="handle-knob" />
          </div>

          <!-- Borde de luz cálida que se asoma -->
          <span class="door-crack-light" aria-hidden="true" />
        </button>

        <!-- Escalón nevado -->
        <div class="snow-step" aria-hidden="true">
          <div class="snow-drift" />
        </div>
      </div>
    </div>

    <!-- Invitación inferior -->
    <div class="entrance-footer">
      <button type="button" class="enter-pill" :disabled="isOpening" @click="handleEnter">
        <span class="pill-heart">♥</span>
        <span>{{ isOpening ? 'Abriendo nuestra magia…' : ADVENT_CONFIG.doorCta }}</span>
        <span class="pill-arrow">→</span>
      </button>
    </div>
  </section>
</template>

<style scoped>
.entrance-scene {
  position: relative;
  z-index: 2;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem 1.25rem 2.5rem;
  gap: 1.5rem;
  transition:
    transform 0.9s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.75s ease;
  transform-origin: center 54%;
}

.entrance-scene.is-zooming {
  transform: scale(1.85);
  opacity: 0;
  pointer-events: none;
}

.entrance-header {
  text-align: center;
  max-width: 560px;
  transition: opacity 0.45s ease, transform 0.55s ease;
}

.entrance-scene.is-opening .entrance-header,
.entrance-scene.is-opening .entrance-footer {
  opacity: 0;
  transform: translateY(-10px);
}

.eyebrow {
  margin: 0 0 0.35rem;
  font-size: 0.78rem;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--gold-light);
  opacity: 0.9;
}

.title {
  margin: 0;
  font-size: clamp(2.15rem, 4.5vw, 3.4rem);
  font-weight: 600;
  line-height: 1.08;
  color: var(--text-light);
  text-shadow: 0 4px 24px rgba(0, 0, 0, 0.55);
}

.subtitle {
  margin: 0.55rem 0 0;
  font-size: 0.98rem;
  color: var(--text-muted);
}

/* Escenario de la puerta */
.porch-stage {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.4rem 3.4rem 0.6rem;
}

/* Guirnalda de luces superiores */
.fairy-lights {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: min(370px, 86vw);
  display: flex;
  justify-content: space-between;
  padding: 0 12px;
  pointer-events: none;
  z-index: 4;
}

.fairy-lights::before {
  content: '';
  position: absolute;
  top: 4px;
  left: 6px;
  right: 6px;
  height: 16px;
  border-bottom: 2px solid rgba(25, 58, 44, 0.85);
  border-radius: 50%;
}

.bulb {
  width: 9px;
  height: 12px;
  border-radius: 50% 50% 45% 45%;
  background: #ffe39b;
  box-shadow: 0 0 12px 3px rgba(255, 224, 140, 0.78);
  animation: twinkle 2.4s ease-in-out infinite;
  margin-top: 10px;
}

.bulb.is-rose {
  background: #ff9eb2;
  box-shadow: 0 0 12px 3px rgba(255, 158, 178, 0.7);
}

.bulb.is-emerald {
  background: #9ef0c8;
  box-shadow: 0 0 10px 2px rgba(158, 240, 200, 0.55);
}

/* Faroles laterales */
.lantern {
  position: absolute;
  top: 34%;
  width: 34px;
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 3;
  animation: floatSlow 4.2s ease-in-out infinite;
}

.lantern-left {
  left: 0;
}

.lantern-right {
  right: 0;
  animation-delay: 1.4s;
}

.lantern-cap {
  width: 24px;
  height: 8px;
  background: linear-gradient(180deg, #4b3126, #281712);
  border-radius: 6px 6px 2px 2px;
  border: 1px solid rgba(223, 177, 101, 0.4);
}

.lantern-glass {
  width: 26px;
  height: 36px;
  background: radial-gradient(circle at center, rgba(255, 225, 148, 0.9), rgba(217, 127, 67, 0.35));
  border: 2px solid #3a231c;
  border-radius: 4px 4px 8px 8px;
  display: grid;
  place-items: center;
  box-shadow:
    0 0 26px 8px rgba(255, 206, 117, 0.32),
    inset 0 0 10px rgba(255, 240, 195, 0.85);
}

.lantern-flame {
  width: 8px;
  height: 13px;
  border-radius: 50% 50% 45% 45%;
  background: radial-gradient(circle at 50% 65%, #fff8dc 15%, #ffbd59 75%, transparent 100%);
  animation: twinkle 1.6s ease-in-out infinite;
}

/* Marco de la puerta */
.door-arch {
  position: relative;
  width: clamp(238px, 62vw, 290px);
  height: clamp(360px, 56vh, 430px);
  padding: 14px 14px 0;
  border-radius: 140px 140px 10px 10px;
  background: linear-gradient(180deg, #3c1822 0%, #240c13 100%);
  border: 3px solid rgba(223, 177, 101, 0.55);
  box-shadow:
    0 24px 60px rgba(0, 0, 0, 0.72),
    inset 0 0 24px rgba(0, 0, 0, 0.65),
    0 0 42px rgba(223, 177, 101, 0.16);
  perspective: 1400px;
}

/* Guirnalda verde superior */
.garland-top {
  position: absolute;
  top: -10px;
  left: 16px;
  right: 16px;
  height: 24px;
  border-radius: 999px;
  background:
    radial-gradient(circle at 15% 50%, #27644b 0%, #153c2c 65%),
    linear-gradient(90deg, #163d2d, #29694f, #163d2d);
  border: 1px solid rgba(154, 219, 182, 0.25);
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  z-index: 4;
  pointer-events: none;
}

.berry {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #ff9eb0, #b81d38);
  box-shadow: 0 0 6px rgba(255, 115, 140, 0.55);
}

/* Luz interior detrás de la puerta */
.interior-glow {
  position: relative;
  width: 100%;
  height: calc(100% - 14px);
  border-radius: 126px 126px 4px 4px;
  background: radial-gradient(
    circle at 50% 48%,
    #fff7e2 0%,
    #ffd78b 34%,
    #d47f52 72%,
    #63212d 100%
  );
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  box-shadow: inset 0 0 40px rgba(255, 240, 200, 0.9);
}

.interior-tree-glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 60%, rgba(255, 255, 255, 0.65), transparent 65%);
  opacity: 0.7;
}

.heart-float {
  position: relative;
  font-size: 2.3rem;
  color: #a8223d;
  filter: drop-shadow(0 4px 12px rgba(168, 34, 61, 0.4));
  animation: floatSlow 2.6s ease-in-out infinite;
}

.interior-text {
  position: relative;
  margin: 0;
  padding: 0 1.2rem;
  text-align: center;
  font-size: 1.35rem;
  font-weight: 600;
  color: #531724;
}

/* Hoja de la puerta navideña */
.christmas-door {
  position: absolute;
  top: 14px;
  left: 14px;
  width: calc(100% - 28px);
  height: calc(100% - 28px);
  border: 2px solid rgba(235, 189, 115, 0.65);
  border-radius: 126px 126px 4px 4px;
  padding: 1.5rem 1.1rem 1.2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  background:
    linear-gradient(155deg, rgba(255, 255, 255, 0.08), transparent 40%),
    linear-gradient(180deg, #7c182c 0%, #5c1020 55%, #440a16 100%);
  box-shadow:
    inset 0 0 24px rgba(0, 0, 0, 0.45),
    0 8px 20px rgba(0, 0, 0, 0.4);
  transform-origin: left center;
  transform-style: preserve-3d;
  transition:
    transform 1.05s cubic-bezier(0.32, 0.04, 0.22, 1),
    filter 0.3s ease,
    box-shadow 0.3s ease;
  z-index: 3;
}

.christmas-door:hover:not(:disabled) {
  filter: brightness(1.07);
  box-shadow:
    inset 0 0 24px rgba(0, 0, 0, 0.35),
    0 0 32px rgba(255, 217, 143, 0.32);
}

.christmas-door:hover:not(:disabled) .door-crack-light {
  opacity: 0.75;
}

.entrance-scene.is-opening .christmas-door {
  transform: rotateY(-108deg);
  box-shadow: -12px 10px 30px rgba(0, 0, 0, 0.6);
}

.door-crack-light {
  position: absolute;
  top: 10%;
  right: -2px;
  bottom: 4%;
  width: 4px;
  background: linear-gradient(180deg, transparent, #ffe8a8, transparent);
  opacity: 0.25;
  transition: opacity 0.3s ease;
  pointer-events: none;
}

/* Corona navideña */
.door-panel-top {
  display: grid;
  place-items: center;
  margin-top: 0.35rem;
}

.wreath {
  position: relative;
  width: 96px;
  height: 96px;
  display: grid;
  place-items: center;
}

.wreath-ring {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 15px solid #1e563f;
  box-shadow:
    inset 0 0 10px rgba(8, 25, 18, 0.75),
    0 6px 14px rgba(0, 0, 0, 0.45),
    0 0 0 2px rgba(133, 198, 165, 0.22);
  background: transparent;
}

.wreath-berry {
  position: absolute;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #ffb0be, #c61c3d);
  box-shadow: 0 0 5px rgba(255, 160, 180, 0.55);
}
.b1 { top: 6px; left: 32px; }
.b2 { top: 18px; right: 12px; }
.b3 { bottom: 26px; right: 8px; }
.b4 { bottom: 16px; left: 14px; }
.b5 { top: 24px; left: 10px; }
.b6 { top: 8px; right: 28px; }

.wreath-bow {
  position: absolute;
  bottom: -6px;
  width: 34px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.bow-loop {
  position: absolute;
  top: 0;
  width: 15px;
  height: 11px;
  background: linear-gradient(135deg, #f05a74, #a41834);
  border-radius: 8px 8px 2px 8px;
}
.bow-loop.left {
  left: 1px;
  transform: rotate(-18deg);
}
.bow-loop.right {
  right: 1px;
  transform: scaleX(-1) rotate(-18deg);
}

.bow-knot {
  position: relative;
  z-index: 2;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #ff7e95;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
}

.bow-tail {
  position: absolute;
  top: 9px;
  width: 6px;
  height: 14px;
  background: #9f1732;
  border-radius: 0 0 3px 3px;
}
.bow-tail.left {
  left: 9px;
  transform: rotate(16deg);
}
.bow-tail.right {
  right: 9px;
  transform: rotate(-16deg);
}

.wreath-heart {
  position: absolute;
  font-size: 1.55rem;
  color: var(--gold-light);
  text-shadow: 0 2px 10px rgba(255, 218, 138, 0.65);
  animation: floatSlow 3s ease-in-out infinite;
}

/* Placa dedicatoria */
.door-plaque {
  padding: 0.34rem 0.85rem;
  border-radius: 999px;
  background: linear-gradient(135deg, #f5d896, #c69142);
  color: #36131c;
  font-size: 0.92rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  box-shadow:
    0 3px 10px rgba(0, 0, 0, 0.4),
    inset 0 1px 1px rgba(255, 255, 255, 0.6);
}

/* Molduras inferiores */
.door-panels-bottom {
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  padding: 0 8px 4px;
}

.wood-inset {
  height: clamp(72px, 12vh, 96px);
  border-radius: 6px;
  background: linear-gradient(180deg, rgba(38, 6, 13, 0.35), rgba(92, 16, 32, 0.25));
  border: 1.5px solid rgba(223, 177, 101, 0.28);
  box-shadow: inset 0 4px 10px rgba(0, 0, 0, 0.4);
}

/* Picaporte dorado */
.door-handle {
  position: absolute;
  right: 13px;
  top: 56%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.handle-plate {
  width: 10px;
  height: 26px;
  border-radius: 999px;
  background: linear-gradient(180deg, #ffe5a5, #b48034);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.5);
}

.handle-knob {
  position: absolute;
  top: 5px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #fff6d6, #d9a14a 68%, #8f5f1d);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.55);
  transition: transform 0.25s ease;
}

.christmas-door:hover:not(:disabled) .handle-knob {
  transform: scale(1.12);
}

/* Escalón nevado */
.snow-step {
  position: absolute;
  bottom: -10px;
  left: -14px;
  right: -14px;
  height: 18px;
  border-radius: 8px;
  background: linear-gradient(180deg, #4f2b34, #281117);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.65);
  overflow: hidden;
}

.snow-drift {
  height: 8px;
  background: linear-gradient(180deg, #ffffff, #e9eff8);
  border-radius: 0 0 50% 50% / 0 0 8px 8px;
  opacity: 0.92;
}

/* Botón inferior */
.entrance-footer {
  transition: opacity 0.4s ease, transform 0.4s ease;
}

.enter-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.85rem 1.55rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 227, 163, 0.5);
  background: linear-gradient(135deg, rgba(143, 29, 50, 0.92), rgba(74, 15, 31, 0.95));
  color: var(--text-light);
  font-size: 0.96rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  box-shadow:
    0 12px 30px rgba(0, 0, 0, 0.45),
    0 0 24px rgba(223, 177, 101, 0.2);
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease;
  animation: pulseGlow 3s ease-in-out infinite;
}

.enter-pill:hover:not(:disabled) {
  transform: translateY(-2px) scale(1.02);
  border-color: var(--gold-light);
}

.pill-heart {
  color: var(--rose-soft);
}

.pill-arrow {
  transition: transform 0.25s ease;
}

.enter-pill:hover:not(:disabled) .pill-arrow {
  transform: translateX(4px);
}

@media (max-width: 520px) {
  .entrance-scene {
    min-height: 100dvh;
    padding: 1.25rem 0.9rem 1.75rem;
    gap: 1.05rem;
  }

  .porch-stage {
    padding: 1.2rem 2.1rem 0.5rem;
    max-width: 100%;
  }

  .door-arch {
    width: clamp(216px, 60vw, 258px);
    height: clamp(315px, 47dvh, 376px);
  }

  .wreath {
    transform: scale(0.84);
  }

  .door-plaque {
    font-size: 0.8rem;
    padding: 0.3rem 0.72rem;
    text-align: center;
  }

  .wood-inset {
    height: clamp(54px, 9.5vh, 76px);
  }

  .lantern {
    transform: scale(0.76);
  }

  .lantern-left {
    left: 2px;
  }

  .lantern-right {
    right: 2px;
  }

  .enter-pill {
    padding: 0.78rem 1.3rem;
    font-size: 0.9rem;
  }
}
</style>
