<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
  unlocked: {
    type: Boolean,
    required: true,
  },
  opened: {
    type: Boolean,
    required: true,
  },
  isToday: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['open', 'locked-click'])

const isShaking = ref(false)
const isAnimatingOpen = ref(false)

const motifSymbol = computed(() => {
  const map = {
    heart: '♥',
    star: '✦',
    holly: '❄',
    gift: '🎀',
    snowflake: '❅',
    envelope: '✉',
    music: '♪',
  }
  return map[props.item.motif] || '♥'
})

function handleClick() {
  if (!props.unlocked) {
    isShaking.value = true
    emit('locked-click', props.item)
    window.setTimeout(() => {
      isShaking.value = false
    }, 520)
    return
  }

  if (!props.opened && !isAnimatingOpen.value) {
    isAnimatingOpen.value = true
    window.setTimeout(() => {
      emit('open', props.item)
      isAnimatingOpen.value = false
    }, 460)
    return
  }

  emit('open', props.item)
}
</script>

<template>
  <button
    type="button"
    class="advent-tile"
    :class="[
      `size-${item.size || 'normal'}`,
      `theme-${item.color || 'crimson'}`,
      {
        'is-unlocked': unlocked,
        'is-locked': !unlocked,
        'is-opened': opened || isAnimatingOpen,
        'is-today': isToday && !opened,
        'is-eve': item.day === 24,
        'is-shaking': isShaking,
      },
    ]"
    :aria-label="
      unlocked
        ? `Día ${item.day} de diciembre${opened ? ', ya abierto' : ', listo para abrir'}`
        : `Día ${item.day} de diciembre, bloqueado hasta el ${item.day} de diciembre`
    "
    @click="handleClick"
  >
    <!-- Interior revelado detrás de la puertecita -->
    <div class="tile-interior">
      <span class="interior-seal">{{ item.day === 24 ? '🎄' : '♥' }}</span>
      <span class="font-display interior-day">{{ item.day }}</span>
      <span class="interior-title">{{ item.title }}</span>
      <span class="interior-cta">Ver detalle</span>
    </div>

    <!-- Puerta frontal con perspectiva 3D -->
    <div class="tile-door">
      <span class="door-ribbon" aria-hidden="true" />

      <div class="door-top-row">
        <span class="motif-badge" aria-hidden="true">{{ motifSymbol }}</span>
        <span v-if="isToday && !opened" class="today-pill">Hoy</span>
        <span v-else-if="!unlocked" class="lock-pill" aria-hidden="true">🔒</span>
      </div>

      <div class="door-center">
        <span class="font-display day-number">{{ item.day }}</span>
        <span v-if="item.size === 'featured'" class="featured-caption">Nochebuena</span>
      </div>

      <div class="door-bottom-row">
        <span class="door-label">
          {{ !unlocked ? 'Aún no' : opened ? 'Abierto' : 'Abrir' }}
        </span>
      </div>
    </div>
  </button>
</template>

<style scoped>
.advent-tile {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 124px;
  padding: 0;
  border: 0;
  background: transparent;
  perspective: 960px;
  text-align: left;
  border-radius: 18px;
}

/* Tamaños variados en mosaico */
.advent-tile.size-wide {
  grid-column: span 2;
}

.advent-tile.size-tall {
  grid-row: span 2;
}

.advent-tile.size-featured {
  grid-column: span 2;
  grid-row: span 2;
}

@media (min-width: 921px) {
  .advent-tile.size-featured {
    grid-column: 5 / span 2;
    grid-row: 5 / span 2;
  }
}

@media (max-width: 920px) and (min-width: 561px) {
  .advent-tile.size-featured {
    grid-column: 1 / -1;
    grid-row: span 1;
  }
}

.advent-tile.is-shaking {
  animation: shakeGentle 0.48s ease;
}

/* Interior descubierto */
.tile-interior {
  position: absolute;
  inset: 0;
  border-radius: 18px;
  padding: 0.9rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  text-align: center;
  background: linear-gradient(155deg, #fff5ea 0%, #f6dec9 100%);
  border: 2px solid rgba(223, 177, 101, 0.8);
  color: var(--text-ink);
  box-shadow:
    inset 0 0 18px rgba(217, 107, 126, 0.16),
    0 12px 28px rgba(0, 0, 0, 0.35);
}

.interior-seal {
  font-size: 1.05rem;
  color: var(--crimson);
}

.interior-day {
  font-size: 1.75rem;
  font-weight: 700;
  line-height: 1;
  color: var(--crimson);
}

.size-featured .interior-day {
  font-size: 2.5rem;
}

.interior-title {
  font-size: 0.78rem;
  font-weight: 600;
  color: #5b2532;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.interior-cta {
  margin-top: 0.2rem;
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--gold-deep);
}

/* Puerta frontal base */
.tile-door {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 18px;
  padding: 0.8rem 0.9rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transform-origin: left center;
  backface-visibility: hidden;
  transition:
    transform 0.55s cubic-bezier(0.32, 0.08, 0.24, 1),
    opacity 0.45s ease,
    box-shadow 0.28s ease,
    border-color 0.28s ease,
    filter 0.28s ease;
  border: 1.5px solid rgba(255, 227, 163, 0.42);
  box-shadow:
    inset 0 0 22px rgba(0, 0, 0, 0.28),
    0 10px 24px rgba(0, 0, 0, 0.34);
}

/* Paleta de 6 colores amorosos y navideños */
.theme-crimson .tile-door {
  background:
    radial-gradient(circle at 20% 15%, rgba(255, 190, 200, 0.16), transparent 55%),
    linear-gradient(165deg, #981d37 0%, #5c1022 100%);
  border-color: rgba(255, 227, 163, 0.48);
}

.theme-pine .tile-door {
  background:
    radial-gradient(circle at 80% 20%, rgba(167, 240, 206, 0.14), transparent 55%),
    linear-gradient(165deg, #215b45 0%, #103226 100%);
  border-color: rgba(190, 232, 207, 0.38);
}

.theme-rose .tile-door {
  background:
    radial-gradient(circle at 22% 18%, rgba(255, 235, 240, 0.22), transparent 55%),
    linear-gradient(165deg, #c95870 0%, #83293f 100%);
  border-color: rgba(255, 214, 222, 0.52);
}

.theme-gold .tile-door {
  background:
    radial-gradient(circle at 25% 15%, rgba(255, 255, 242, 0.42), transparent 55%),
    linear-gradient(160deg, #f3d285 0%, #c8913d 100%);
  border-color: rgba(255, 246, 214, 0.72);
  box-shadow:
    inset 0 0 18px rgba(120, 72, 16, 0.2),
    0 10px 24px rgba(0, 0, 0, 0.32);
}

.theme-plum .tile-door {
  background:
    radial-gradient(circle at 75% 15%, rgba(245, 184, 194, 0.16), transparent 55%),
    linear-gradient(165deg, #632b4f 0%, #36142b 100%);
  border-color: rgba(245, 184, 194, 0.4);
}

.theme-cream .tile-door {
  background:
    radial-gradient(circle at 25% 18%, rgba(255, 255, 255, 0.7), transparent 55%),
    linear-gradient(165deg, #fff5eb 0%, #ebd1bc 100%);
  border-color: rgba(217, 107, 126, 0.48);
  box-shadow:
    inset 0 0 16px rgba(143, 29, 50, 0.1),
    0 10px 24px rgba(0, 0, 0, 0.3);
}

/* Contraste de texto para tarjetas claras (gold y cream) */
.theme-gold .day-number,
.theme-cream .day-number {
  color: #4a1220;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.45);
}

.theme-gold .motif-badge,
.theme-cream .motif-badge {
  color: #7c1c31;
}

.theme-gold .door-label,
.theme-cream .door-label {
  color: #5b1828;
}

/* Detalle decorativo sutil de listón en tarjetas grandes */
.door-ribbon {
  display: none;
}

.size-wide .door-ribbon,
.size-featured .door-ribbon {
  display: block;
  position: absolute;
  inset: 8px;
  border-radius: 12px;
  border: 1px dashed rgba(255, 240, 208, 0.28);
  pointer-events: none;
}

.theme-gold.size-wide .door-ribbon,
.theme-cream.size-wide .door-ribbon {
  border-color: rgba(124, 28, 49, 0.22);
}

.advent-tile.is-eve .tile-door {
  border-width: 2px;
  border-color: rgba(255, 232, 168, 0.82);
}

/* Estado desbloqueado y listo para abrir */
.advent-tile.is-unlocked:not(.is-opened):hover .tile-door {
  transform: rotateY(-13deg);
  box-shadow:
    0 0 26px rgba(255, 227, 163, 0.3),
    0 14px 28px rgba(0, 0, 0, 0.45);
}

/* Destaque para el día de hoy */
.advent-tile.is-today .tile-door {
  border-color: var(--gold-light);
  animation: pulseGlow 2.8s ease-in-out infinite;
}

/* Estado ya abierto */
.advent-tile.is-opened .tile-door {
  transform: rotateY(-102deg);
  opacity: 0.14;
  pointer-events: none;
}

.advent-tile.is-opened:hover .tile-interior {
  border-color: var(--rose-main);
  transform: translateY(-2px);
  transition: transform 0.22s ease, border-color 0.22s ease;
}

/* Estado bloqueado: conserva su color con un sutil efecto escarchado */
.advent-tile.is-locked .tile-door {
  filter: saturate(0.75) brightness(0.82);
}

.advent-tile.is-locked .tile-door::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(14, 6, 10, 0.22));
  pointer-events: none;
}

.advent-tile.is-locked:hover .tile-door {
  filter: saturate(0.88) brightness(0.92);
}

.door-top-row {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.35rem;
}

.motif-badge {
  font-size: 0.95rem;
  color: var(--gold-light);
  opacity: 0.92;
}

.today-pill {
  padding: 0.16rem 0.55rem;
  border-radius: 999px;
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  background: linear-gradient(135deg, #ffe5a3, #dfb165);
  color: #36131c;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
}

.lock-pill {
  font-size: 0.78rem;
  opacity: 0.8;
}

.door-center {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.15rem;
}

.day-number {
  font-size: clamp(2.1rem, 3.6vw, 2.75rem);
  font-weight: 700;
  line-height: 1;
  color: var(--text-light);
  text-shadow: 0 3px 12px rgba(0, 0, 0, 0.38);
}

.size-wide .day-number,
.size-tall .day-number {
  font-size: clamp(2.4rem, 4.1vw, 3.15rem);
}

.size-featured .day-number {
  font-size: clamp(3.3rem, 5.5vw, 4.4rem);
}

.featured-caption {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--gold-light);
  opacity: 0.92;
}

.door-bottom-row {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: center;
}

.door-label {
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--gold-light);
  opacity: 0.92;
}

@media (max-width: 560px) {
  .tile-interior {
    padding: 0.6rem 0.55rem;
    gap: 0.18rem;
  }

  .interior-day {
    font-size: 1.48rem;
  }

  .interior-title {
    font-size: 0.72rem;
    line-height: 1.22;
  }

  .tile-door {
    padding: 0.65rem 0.72rem;
  }

  .size-wide .door-ribbon,
  .size-featured .door-ribbon {
    inset: 6px;
  }
}
</style>
