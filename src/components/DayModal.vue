<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'

const props = defineProps({
  dayItem: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['close'])

const COUPON_STORAGE_KEY = 'advent_redeemed_coupons_2026'
const redeemedCoupons = ref([])

function loadRedeemedCoupons() {
  try {
    const raw = localStorage.getItem(COUPON_STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

redeemedCoupons.value = loadRedeemedCoupons()

const isCouponRedeemed = computed(() => {
  if (!props.dayItem) return false
  return redeemedCoupons.value.includes(props.dayItem.day)
})

function toggleCouponRedeem() {
  if (!props.dayItem) return
  const day = props.dayItem.day
  if (redeemedCoupons.value.includes(day)) {
    redeemedCoupons.value = redeemedCoupons.value.filter((d) => d !== day)
  } else {
    redeemedCoupons.value = [...redeemedCoupons.value, day]
  }
  try {
    localStorage.setItem(COUPON_STORAGE_KEY, JSON.stringify(redeemedCoupons.value))
  } catch {
    // Ignora si el almacenamiento está restringido
  }
}

const sealSymbol = computed(() => {
  if (!props.dayItem) return '♥'
  const map = {
    letter: '✉',
    photo: '📷',
    media: '♪',
    coupon: '🎀',
    finale: '🎄',
  }
  return map[props.dayItem.type] || '♥'
})

const imageFailed = ref(false)
watch(
  () => props.dayItem,
  () => {
    imageFailed.value = false
  }
)

function handleKeydown(event) {
  if (event.key === 'Escape') {
    emit('close')
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Transition name="modal-fade">
    <div
      v-if="dayItem"
      class="modal-backdrop"
      role="dialog"
      aria-modal="true"
      :aria-label="`Sorpresa del día ${dayItem.day} de diciembre`"
      @click.self="emit('close')"
    >
      <article class="letter-card" :class="`modal-type-${dayItem.type || 'letter'}`">
        <button
          type="button"
          class="close-btn"
          aria-label="Cerrar ventana"
          @click="emit('close')"
        >
          ✕
        </button>

        <div class="wax-seal" aria-hidden="true">
          <span>{{ sealSymbol }}</span>
        </div>

        <p class="date-tag">{{ dayItem.day }} de diciembre · {{ dayItem.tag }}</p>
        <h2 class="font-display card-title">{{ dayItem.title }}</h2>

        <div class="divider" aria-hidden="true">
          <span class="line" />
          <span class="star">✦</span>
          <span class="line" />
        </div>

        <!-- Tipo FOTO + TEXTO (días 2, 6, 10, 14, 18, 22) -->
        <div v-if="dayItem.type === 'photo'" class="photo-block">
          <figure class="polaroid-frame">
            <img
              v-if="dayItem.photoUrl && !imageFailed"
              :src="dayItem.photoUrl"
              :alt="dayItem.photoCaption || dayItem.title"
              class="polaroid-img"
              @error="imageFailed = true"
            />
            <div v-else class="polaroid-fallback">
              <span>📷</span>
              <p>Agrega tu imagen en {{ dayItem.photoUrl }}</p>
            </div>
            <figcaption v-if="dayItem.photoCaption" class="font-display polaroid-caption">
              {{ dayItem.photoCaption }}
            </figcaption>
          </figure>
          <p class="message-body photo-message">{{ dayItem.message }}</p>
        </div>

        <!-- Tipo CANCIÓN / VIDEO / AUDIO (días 3, 7, 11, 15, 19, 23) -->
        <div v-else-if="dayItem.type === 'media'" class="media-block">
          <div class="media-player-card">
            <span class="vinyl-disc" aria-hidden="true">♫</span>
            <div class="media-info">
              <span class="media-kicker">Para escuchar / ver hoy</span>
              <strong class="media-name">{{ dayItem.mediaTitle }}</strong>
            </div>
          </div>

          <p class="message-body">{{ dayItem.message }}</p>

          <a
            v-if="dayItem.mediaUrl"
            :href="dayItem.mediaUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="media-link-btn"
          >
            Abrir enlace especial ↗
          </a>
          <p v-else class="media-pending-badge">
            ♪ Espacio listo para tu enlace de Spotify, YouTube o audio
          </p>
        </div>

        <!-- Tipo VALE / CUPÓN ROMÁNTICO (días 4, 8, 12, 16, 20) -->
        <div v-else-if="dayItem.type === 'coupon'" class="coupon-block">
          <div class="coupon-ticket" :class="{ 'is-redeemed': isCouponRedeemed }">
            <span class="coupon-code">{{ dayItem.couponCode }}</span>
            <p class="message-body">{{ dayItem.message }}</p>
            <p v-if="dayItem.couponNote" class="coupon-note">{{ dayItem.couponNote }}</p>
          </div>

          <button type="button" class="redeem-btn" @click="toggleCouponRedeem">
            {{ isCouponRedeemed ? '✓ Vale canjeado con amor' : 'Canjear este vale ♥' }}
          </button>
        </div>

        <!-- Tipo CARTA / FINALE (días 1, 5, 9, 13, 17, 21 y 24) -->
        <div v-else class="letter-block">
          <p class="message-body">{{ dayItem.message }}</p>
          <a
            v-if="dayItem.mediaUrl"
            :href="dayItem.mediaUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="media-link-btn"
          >
            Ver sorpresa de Nochebuena ↗
          </a>
        </div>

        <div v-if="dayItem.hint" class="placeholder-box">
          <span class="placeholder-icon" aria-hidden="true">✨</span>
          <p class="placeholder-text">{{ dayItem.hint }}</p>
        </div>

        <button type="button" class="done-btn" @click="emit('close')">
          Guardar en el corazón ♥
        </button>
      </article>
    </div>
  </Transition>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: grid;
  place-items: center;
  padding: 1.25rem;
  overflow-y: auto;
  background: rgba(12, 4, 8, 0.78);
  backdrop-filter: blur(8px);
}

.letter-card {
  position: relative;
  width: min(490px, 100%);
  margin: 2rem auto;
  padding: 2.5rem 1.75rem 1.85rem;
  border-radius: 26px;
  text-align: center;
  color: var(--text-ink);
  background:
    radial-gradient(circle at top, rgba(255, 255, 255, 0.92), transparent 60%),
    linear-gradient(170deg, var(--surface-parchment) 0%, var(--surface-parchment-2) 100%);
  border: 2px solid rgba(223, 177, 101, 0.78);
  box-shadow:
    0 28px 70px rgba(0, 0, 0, 0.68),
    0 0 40px rgba(255, 227, 163, 0.18);
}

.modal-type-finale {
  border-color: #e6b85c;
  box-shadow:
    0 28px 70px rgba(0, 0, 0, 0.72),
    0 0 55px rgba(255, 219, 130, 0.3);
}

.close-btn {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid rgba(59, 23, 33, 0.16);
  background: rgba(255, 255, 255, 0.7);
  color: var(--text-ink);
  font-size: 0.95rem;
  display: grid;
  place-items: center;
  transition: transform 0.2s ease, background 0.2s ease;
}

.close-btn:hover {
  transform: scale(1.08);
  background: #ffffff;
}

.wax-seal {
  width: 56px;
  height: 56px;
  margin: -4.1rem auto 0.85rem;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 1.35rem;
  color: #ffe8b8;
  background: radial-gradient(circle at 35% 30%, #c82f4e, #7c1429 72%);
  border: 3px solid #f7dfad;
  box-shadow: 0 10px 22px rgba(92, 16, 32, 0.45);
}

.date-tag {
  margin: 0;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--crimson);
}

.card-title {
  margin: 0.35rem 0 0;
  font-size: clamp(1.7rem, 4vw, 2.15rem);
  font-weight: 700;
  line-height: 1.12;
  color: #36121b;
}

.divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  margin: 0.95rem auto 1.1rem;
  width: 72%;
}

.line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(165, 119, 50, 0.55), transparent);
}

.star {
  color: var(--gold-deep);
  font-size: 0.85rem;
}

.message-body {
  margin: 0;
  font-size: 1rem;
  line-height: 1.65;
  color: #4a202c;
}

/* Bloque Foto + Texto */
.photo-block {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.polaroid-frame {
  margin: 0 auto;
  width: min(330px, 100%);
  padding: 0.65rem 0.65rem 0.85rem;
  border-radius: 14px;
  background: #ffffff;
  border: 1px solid rgba(165, 119, 50, 0.25);
  box-shadow:
    0 14px 30px rgba(59, 23, 33, 0.16),
    0 2px 6px rgba(0, 0, 0, 0.08);
  transform: rotate(-1deg);
}

.polaroid-img {
  display: block;
  width: 100%;
  max-height: 310px;
  object-fit: cover;
  border-radius: 8px;
}

.polaroid-fallback {
  height: 180px;
  border-radius: 8px;
  background: #f9ece4;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 1rem;
  font-size: 0.82rem;
  color: #6b3442;
}

.polaroid-caption {
  margin-top: 0.55rem;
  font-size: 1.15rem;
  font-weight: 600;
  color: #5c1929;
}

.photo-message {
  padding: 0.85rem 1rem;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.62);
  border: 1px solid rgba(223, 177, 101, 0.35);
}

/* Bloque Canción / Video / Audio */
.media-block {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
}

.media-player-card {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.85rem 1rem;
  border-radius: 16px;
  text-align: left;
  background: linear-gradient(135deg, #4b1222, #250811);
  color: #fff6ee;
  border: 1px solid rgba(255, 227, 163, 0.42);
  box-shadow: 0 10px 24px rgba(45, 10, 20, 0.22);
}

.vinyl-disc {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 1.25rem;
  color: #36131c;
  background: radial-gradient(circle, #ffe4a3 35%, #d69c46 100%);
  box-shadow: 0 0 14px rgba(255, 227, 163, 0.4);
}

.media-info {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.media-kicker {
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--gold-light);
}

.media-name {
  font-size: 0.94rem;
  font-weight: 600;
}

.media-link-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.68rem 1.25rem;
  border-radius: 999px;
  text-decoration: none;
  font-size: 0.88rem;
  font-weight: 600;
  color: #36131c;
  background: linear-gradient(135deg, #ffe5a3, #dfb165);
  box-shadow: 0 8px 18px rgba(165, 119, 50, 0.26);
  transition: transform 0.2s ease;
}

.media-link-btn:hover {
  transform: translateY(-1px);
}

.media-pending-badge {
  margin: 0;
  padding: 0.5rem 0.9rem;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 600;
  color: #6b2d3c;
  background: rgba(223, 177, 101, 0.22);
}

/* Bloque Vale / Cupón */
.coupon-block {
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
  align-items: center;
}

.coupon-ticket {
  width: 100%;
  padding: 1.15rem 1.1rem;
  border-radius: 18px;
  background: linear-gradient(145deg, #fffdf9, #f9e6cf);
  border: 2px dashed #b97d31;
  box-shadow: inset 0 0 18px rgba(223, 177, 101, 0.18);
  transition: opacity 0.25s ease;
}

.coupon-ticket.is-redeemed {
  border-color: #2c6b51;
  background: linear-gradient(145deg, #f4fbf7, #e1f1e9);
}

.coupon-code {
  display: inline-block;
  margin-bottom: 0.55rem;
  padding: 0.22rem 0.7rem;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #fff8f1;
  background: #8f1d32;
}

.coupon-ticket.is-redeemed .coupon-code {
  background: #235943;
}

.coupon-note {
  margin: 0.65rem 0 0;
  font-size: 0.8rem;
  font-style: italic;
  color: #703946;
}

.redeem-btn {
  padding: 0.6rem 1.2rem;
  border-radius: 999px;
  border: 1.5px solid #981e36;
  background: rgba(152, 30, 54, 0.08);
  color: #7e172c;
  font-size: 0.85rem;
  font-weight: 700;
  transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.redeem-btn:hover {
  background: #981e36;
  color: #fff8f1;
  transform: translateY(-1px);
}

/* Caja de nota editable */
.placeholder-box {
  margin-top: 1.15rem;
  padding: 0.72rem 0.95rem;
  border-radius: 14px;
  background: rgba(217, 107, 126, 0.09);
  border: 1px dashed rgba(143, 29, 50, 0.26);
  display: flex;
  align-items: center;
  gap: 0.55rem;
  text-align: left;
}

.placeholder-icon {
  flex-shrink: 0;
}

.placeholder-text {
  margin: 0;
  font-size: 0.77rem;
  line-height: 1.45;
  color: #6b3442;
}

.done-btn {
  margin-top: 1.25rem;
  padding: 0.8rem 1.5rem;
  border: 0;
  border-radius: 999px;
  background: linear-gradient(135deg, #981e36, #641122);
  color: #fff8f1;
  font-size: 0.92rem;
  font-weight: 600;
  box-shadow: 0 10px 22px rgba(100, 17, 34, 0.3);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.done-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 14px 26px rgba(100, 17, 34, 0.4);
}

/* Transición del modal */
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.28s ease;
}

.modal-fade-enter-active .letter-card,
.modal-fade-leave-active .letter-card {
  transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-fade-enter-from .letter-card,
.modal-fade-leave-to .letter-card {
  transform: translateY(14px) scale(0.95);
  opacity: 0;
}
</style>
