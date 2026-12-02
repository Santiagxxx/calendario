<script setup>
// Partículas suaves de nieve y destellos cálidos para el ambiente navideño y romántico.
const snowflakes = Array.from({ length: 34 }, (_, i) => ({
  id: i,
  left: `${(i * 29 + (i % 5) * 7) % 100}%`,
  size: 3 + (i % 5) * 1.4,
  duration: 9 + (i % 7) * 2.2,
  delay: -((i * 1.7) % 14),
  opacity: 0.28 + (i % 4) * 0.16,
  drift: (i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 8),
}))

const sparkles = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${(i * 41 + 11) % 94 + 3}%`,
  top: `${(i * 37 + 9) % 88 + 4}%`,
  delay: `${(i * 0.65) % 4}s`,
  duration: `${3.2 + (i % 4) * 0.8}s`,
  isRose: i % 3 === 0,
}))
</script>

<template>
  <div class="snow-layer" aria-hidden="true">
    <span
      v-for="flake in snowflakes"
      :key="`snow-${flake.id}`"
      class="snowflake"
      :style="{
        left: flake.left,
        width: `${flake.size}px`,
        height: `${flake.size}px`,
        opacity: flake.opacity,
        animationDuration: `${flake.duration}s`,
        animationDelay: `${flake.delay}s`,
        '--drift': `${flake.drift}px`,
      }"
    />
    <span
      v-for="sparkle in sparkles"
      :key="`sparkle-${sparkle.id}`"
      class="sparkle-dot"
      :class="{ 'is-rose': sparkle.isRose }"
      :style="{
        left: sparkle.left,
        top: sparkle.top,
        animationDelay: sparkle.delay,
        animationDuration: sparkle.duration,
      }"
    />
  </div>
</template>

<style scoped>
.snow-layer {
  position: fixed;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 1;
}

.snowflake {
  position: absolute;
  top: -16px;
  border-radius: 50%;
  background: radial-gradient(circle, #ffffff 0%, rgba(255, 246, 238, 0.4) 70%, transparent 100%);
  box-shadow: 0 0 8px rgba(255, 255, 255, 0.35);
  animation-name: snowfall;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}

.sparkle-dot {
  position: absolute;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--gold-light);
  box-shadow: 0 0 12px 3px rgba(255, 227, 163, 0.55);
  animation-name: twinkle;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
}

.sparkle-dot.is-rose {
  background: var(--rose-soft);
  box-shadow: 0 0 12px 3px rgba(245, 184, 194, 0.5);
}

@keyframes snowfall {
  0% {
    transform: translate3d(0, -2vh, 0);
  }
  50% {
    transform: translate3d(var(--drift, 16px), 50vh, 0);
  }
  100% {
    transform: translate3d(calc(var(--drift, 16px) * -0.4), 104vh, 0);
  }
}
</style>
