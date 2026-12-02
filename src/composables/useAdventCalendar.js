import { computed, ref } from 'vue'
import { ADVENT_CONFIG } from '../data/days'

const STORAGE_KEY = `advent_opened_days_live_${ADVENT_CONFIG.targetYear}`
const LEGACY_KEYS = [
  `advent_opened_days_${ADVENT_CONFIG.targetYear}`,
  `advent_opened_days_final_${ADVENT_CONFIG.targetYear}`,
]

function loadOpenedDays() {
  try {
    LEGACY_KEYS.forEach((key) => localStorage.removeItem(key))
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((n) => Number.isInteger(n) && n >= 1 && n <= 24)
  } catch {
    return []
  }
}

export function useAdventCalendar() {
  const openedDays = ref(loadOpenedDays())
  const realNow = new Date()

  // Calcula hasta qué día de diciembre está permitido abrir según la fecha actual
  const maxUnlockedDay = computed(() => {
    const year = realNow.getFullYear()
    const month = realNow.getMonth() // 0 = enero, 11 = diciembre
    const dayOfMonth = realNow.getDate()

    if (year < ADVENT_CONFIG.targetYear) return 0
    if (year > ADVENT_CONFIG.targetYear) return 24
    if (month < 11) return 0

    // En diciembre: si hoy es 1 -> solo 1; si hoy es 5 -> 1..5; si es >=24 -> 1..24
    return Math.min(dayOfMonth, 24)
  })

  const currentDisplayDay = computed(() => {
    if (realNow.getMonth() === 11 && realNow.getFullYear() === ADVENT_CONFIG.targetYear) {
      return realNow.getDate()
    }
    return null
  })

  const formattedTodayLabel = computed(() => {
    return realNow.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
    })
  })

  function isDayUnlocked(day) {
    return day <= maxUnlockedDay.value
  }

  function isToday(day) {
    return currentDisplayDay.value === day
  }

  function isDayOpened(day) {
    return openedDays.value.includes(day)
  }

  function persistOpenedDays() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(openedDays.value))
    } catch {
      // Ignora si el almacenamiento está restringido
    }
  }

  function markDayOpened(day) {
    if (!isDayUnlocked(day)) return false
    if (!openedDays.value.includes(day)) {
      openedDays.value = [...openedDays.value, day].sort((a, b) => a - b)
      persistOpenedDays()
    }
    return true
  }

  return {
    openedDays,
    maxUnlockedDay,
    currentDisplayDay,
    formattedTodayLabel,
    isDayUnlocked,
    isToday,
    isDayOpened,
    markDayOpened,
  }
}
