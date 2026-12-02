<script setup>
import { computed, ref } from 'vue'
import { ADVENT_CONFIG, ADVENT_DAYS } from '../data/days'
import { playLockedTap, playTileOpenChime } from '../utils/chime'
import AdventTile from './AdventTile.vue'
import DayModal from './DayModal.vue'

const props = defineProps({
  calendar: {
    type: Object,
    required: true,
  },
  soundEnabled: {
    type: Boolean,
    default: true,
  },
})

const emit = defineEmits(['toggle-sound', 'back-to-door'])

const activeDay = ref(null)
const toastMessage = ref('')
let toastTimer = null

const unlockedCount = computed(() => props.calendar.maxUnlockedDay.value)
const openedCount = computed(() => props.calendar.openedDays.value.length)

function showToast(message) {
  toastMessage.value = message
  if (toastTimer) {
    window.clearTimeout(toastTimer)
  }
  toastTimer = window.setTimeout(() => {
    toastMessage.value = ''
  }, 3200)
}

function handleOpenDay(item) {
  playTileOpenChime(props.soundEnabled)
  props.calendar.markDayOpened(item.day)
  activeDay.value = item
}

function handleLockedClick(item) {
  playLockedTap(props.soundEnabled)
  showToast(
    `Paciencia, mi amor ✨ El espacio ${item.day} se desbloquea el ${item.day} de diciembre.`
  )
}
</script>

<template>
  <main class="board-shell">
    <!-- Barra superior romántica -->
    <header class="board-header">
      <div class="header-actions">
        <button
          type="button"
          class="ghost-btn"
          title="Volver a la puerta navideña"
          @click="emit('back-to-door')"
        >
          ← Puerta
        </button>

        <button
          type="button"
          class="ghost-btn"
          :aria-pressed="soundEnabled"
          @click="emit('toggle-sound')"
        >
          {{ soundEnabled ? '🔔 Sonido activo' : '🔕 Silencio' }}
        </button>
      </div>

      <p class="board-eyebrow">
        {{ calendar.formattedTodayLabel.value }} · {{ ADVENT_CONFIG.targetYear }}
      </p>
      <h1 class="font-display board-title">{{ ADVENT_CONFIG.coupleTitle }}</h1>
      <p class="board-subtitle">{{ ADVENT_CONFIG.boardGreeting }}</p>

      <!-- Resumen de progreso -->
      <div class="stats-bar" aria-label="Progreso del calendario">
        <span class="stat-pill">
          <strong>{{ unlockedCount }}</strong> / 24 disponibles hoy
        </span>
        <span class="stat-pill is-rose">
          ♥ <strong>{{ openedCount }}</strong> abiertos
        </span>
      </div>
    </header>

    <!-- Tablero de 24 espacios -->
    <section class="calendar-grid" aria-label="Casillas del 1 al 24 de diciembre">
      <AdventTile
        v-for="item in ADVENT_DAYS"
        :key="item.day"
        :item="item"
        :unlocked="calendar.isDayUnlocked(item.day)"
        :opened="calendar.isDayOpened(item.day)"
        :is-today="calendar.isToday(item.day)"
        @open="handleOpenDay"
        @locked-click="handleLockedClick"
      />
    </section>

    <!-- Aviso cariñoso cuando se toca un día futuro -->
    <Transition name="toast-slide">
      <div v-if="toastMessage" class="love-toast" role="status" aria-live="polite">
        {{ toastMessage }}
      </div>
    </Transition>

    <!-- Modal con la carta o detalle del día -->
    <DayModal :day-item="activeDay" @close="activeDay = null" />
  </main>
</template>

<style scoped>
.board-shell {
  position: relative;
  z-index: 2;
  max-width: 1080px;
  margin: 0 auto;
  padding: 1.5rem 1.25rem 4rem;
  animation: boardReveal 0.85s cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes boardReveal {
  from {
    opacity: 0;
    transform: scale(0.95) translateY(14px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.board-header {
  text-align: center;
  margin-bottom: 1.75rem;
}

.header-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.ghost-btn {
  padding: 0.48rem 0.9rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 227, 163, 0.25);
  background: rgba(44, 15, 25, 0.6);
  color: var(--text-light);
  font-size: 0.82rem;
  font-weight: 500;
  backdrop-filter: blur(8px);
  transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;
}

.ghost-btn:hover {
  border-color: rgba(255, 227, 163, 0.65);
  background: rgba(82, 22, 41, 0.75);
  transform: translateY(-1px);
}

.board-eyebrow {
  margin: 0 0 0.25rem;
  font-size: 0.78rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--gold-light);
}

.board-title {
  margin: 0;
  font-size: clamp(2rem, 4.4vw, 3.15rem);
  font-weight: 600;
  line-height: 1.08;
  color: var(--text-light);
}

.board-subtitle {
  margin: 0.45rem 0 0;
  font-size: 0.98rem;
  color: var(--text-muted);
}

.stats-bar {
  margin-top: 1.15rem;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.65rem;
}

.stat-pill {
  padding: 0.42rem 0.95rem;
  border-radius: 999px;
  background: rgba(17, 38, 31, 0.75);
  border: 1px solid rgba(255, 227, 163, 0.28);
  color: var(--text-light);
  font-size: 0.84rem;
}

.stat-pill.is-rose {
  background: rgba(114, 24, 43, 0.62);
  border-color: rgba(245, 184, 194, 0.35);
}

/* Rejilla en mosaico de 24 espacios (tamaños y colores variados) */
.calendar-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  grid-auto-rows: 138px;
  grid-auto-flow: dense;
  gap: 0.95rem;
  padding: 1.35rem;
  border-radius: 26px;
  background: rgba(25, 8, 14, 0.56);
  border: 1px solid rgba(255, 227, 163, 0.22);
  box-shadow: var(--shadow-warm);
  backdrop-filter: blur(10px);
}

/* Toast cariñoso */
.love-toast {
  position: fixed;
  bottom: 1.5rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 40;
  width: min(90vw, 440px);
  padding: 0.85rem 1.2rem;
  border-radius: 16px;
  text-align: center;
  font-size: 0.9rem;
  font-weight: 500;
  color: #fff8f1;
  background: linear-gradient(135deg, rgba(126, 22, 43, 0.96), rgba(62, 14, 27, 0.98));
  border: 1px solid rgba(255, 227, 163, 0.45);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.55);
}

.toast-slide-enter-active,
.toast-slide-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.toast-slide-enter-from,
.toast-slide-leave-to {
  opacity: 0;
  transform: translate(-50%, 14px);
}

@media (max-width: 920px) {
  .calendar-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    grid-auto-rows: 132px;
  }
}

@media (max-width: 560px) {
  .board-shell {
    padding: 1rem 0.75rem 3.5rem;
  }

  .calendar-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-rows: 146px;
    gap: 0.68rem;
    padding: 0.82rem;
    border-radius: 20px;
  }

  .love-toast {
    bottom: max(1rem, env(safe-area-inset-bottom));
    font-size: 0.86rem;
  }
}
</style>
