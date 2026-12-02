<script setup>
import { ref } from 'vue'
import { useAdventCalendar } from './composables/useAdventCalendar'
import { playDoorChime } from './utils/chime'
import SnowfallOverlay from './components/SnowfallOverlay.vue'
import DoorEntrance from './components/DoorEntrance.vue'
import AdventBoard from './components/AdventBoard.vue'

const hasEntered = ref(false)
const soundEnabled = ref(true)
const doorKey = ref(0)

const calendar = useAdventCalendar()

function handleDoorOpening() {
  playDoorChime(soundEnabled.value)
}

function handleDoorEnter() {
  hasEntered.value = true
}

function handleBackToDoor() {
  doorKey.value += 1
  hasEntered.value = false
}

function toggleSound() {
  soundEnabled.value = !soundEnabled.value
}
</script>

<template>
  <div class="app-root">
    <SnowfallOverlay />

    <DoorEntrance
      v-if="!hasEntered"
      :key="doorKey"
      @opening="handleDoorOpening"
      @enter="handleDoorEnter"
    />

    <AdventBoard
      v-else
      :calendar="calendar"
      :sound-enabled="soundEnabled"
      @toggle-sound="toggleSound"
      @back-to-door="handleBackToDoor"
    />
  </div>
</template>

<style scoped>
.app-root {
  position: relative;
  min-height: 100vh;
  min-height: 100dvh;
  overflow-x: clip;
}
</style>
