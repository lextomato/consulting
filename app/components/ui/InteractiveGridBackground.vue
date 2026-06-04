<script setup lang="ts">
interface Props {
  imageSrc?: string;
  imageAlt?: string;
  imageSizes?: string;
  imagePreload?: boolean;
  overlayClass?: string;
}

const props = withDefaults(defineProps<Props>(), {
  imageAlt: "",
  imageSizes: "100vw",
  imagePreload: false,
  overlayClass: "bg-white/82",
});

const containerRef = ref<HTMLElement | null>(null);
let animationFrame = 0;
let targetX = 0;
let targetY = 0;
let trailX = 0;
let trailY = 0;
let hasPointerPosition = false;

const resetMousePosition = () => {
  const el = containerRef.value;
  if (!el) return;

  hasPointerPosition = false;
  el.style.setProperty("--glow-opacity", "0");
  el.style.setProperty("--trail-opacity", "0");
};

const handlePointerMove = (event: PointerEvent) => {
  const el = containerRef.value;
  if (!el) return;

  const rect = el.getBoundingClientRect();
  const isInside =
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom;

  if (!isInside) {
    resetMousePosition();
    return;
  }

  targetX = event.clientX - rect.left;
  targetY = event.clientY - rect.top;

  if (!hasPointerPosition) {
    trailX = targetX;
    trailY = targetY;
    hasPointerPosition = true;
  }

  el.style.setProperty("--glow-opacity", "0.42");
  el.style.setProperty("--trail-opacity", "0.16");
  el.style.setProperty("--mouse-x", `${targetX}px`);
  el.style.setProperty("--mouse-y", `${targetY}px`);
};

onMounted(() => {
  window.addEventListener("pointermove", handlePointerMove, { passive: true });
  window.addEventListener("blur", resetMousePosition);

  const renderTrail = () => {
    const el = containerRef.value;

    if (el && hasPointerPosition) {
      trailX += (targetX - trailX) * 0.16;
      trailY += (targetY - trailY) * 0.16;

      el.style.setProperty("--trail-x", `${trailX}px`);
      el.style.setProperty("--trail-y", `${trailY}px`);
    }

    animationFrame = window.requestAnimationFrame(renderTrail);
  };

  animationFrame = window.requestAnimationFrame(renderTrail);
});

onBeforeUnmount(() => {
  window.cancelAnimationFrame(animationFrame);
  window.removeEventListener("pointermove", handlePointerMove);
  window.removeEventListener("blur", resetMousePosition);
});
</script>

<template>
  <div
    ref="containerRef"
    class="interactive-grid pointer-events-none absolute inset-0 -z-20 overflow-hidden"
    aria-hidden="true"
  >
    <NuxtImg
      v-if="props.imageSrc"
      :src="props.imageSrc"
      :alt="props.imageAlt"
      class="absolute inset-0 size-full object-cover object-center"
      :preload="props.imagePreload"
      :sizes="props.imageSizes"
    />

    <div class="absolute inset-0" :class="props.overlayClass" />

    <div class="grid-layers">
      <div class="grid-base" />
      <div class="grid-trail" />
      <div class="grid-glow" />
      <div class="grid-noise" />
    </div>
  </div>
</template>

<style scoped>
.interactive-grid {
  --grid-size: 60px;
  --grid-color: rgba(20, 32, 45, 0.08);
  --grid-highlight-color: rgba(20, 32, 45, 0.15);
  --cross-opacity: 0.14;
  --cross-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg stroke='%230f172a' stroke-width='1.2' stroke-linecap='round'%3E%3Cpath d='M0 0H6M54 0H60M0 60H6M54 60H60M0 0V6M60 0V6M0 54V60M60 54V60'/%3E%3C/g%3E%3C/svg%3E");
  --cross-highlight-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg stroke='%230f172a' stroke-width='1.35' stroke-linecap='round'%3E%3Cpath d='M0 0H7M53 0H60M0 60H7M53 60H60M0 0V7M60 0V7M0 53V60M60 53V60'/%3E%3C/g%3E%3C/svg%3E");
  --mouse-x: 50%;
  --mouse-y: 50%;
  --trail-x: 50%;
  --trail-y: 50%;
  --glow-opacity: 0;
  --trail-opacity: 0;
}

.grid-layers {
  --edge-fade: 45%;

  position: absolute;
  inset: 0;
  pointer-events: none;

  mask-image:
    linear-gradient(
      to right,
      transparent 0%,
      black var(--edge-fade),
      black calc(100% - var(--edge-fade)),
      transparent 100%
    ),
    linear-gradient(
      to bottom,
      transparent 0%,
      black var(--edge-fade),
      black calc(100% - var(--edge-fade)),
      transparent 100%
    );
  mask-composite: intersect;

  -webkit-mask-image:
    linear-gradient(
      to right,
      transparent 0%,
      black var(--edge-fade),
      black calc(100% - var(--edge-fade)),
      transparent 100%
    ),
    linear-gradient(
      to bottom,
      transparent 0%,
      black var(--edge-fade),
      black calc(100% - var(--edge-fade)),
      transparent 100%
    );
  -webkit-mask-composite: source-in;
}

.grid-base {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;

  background-image:
    linear-gradient(to right, var(--grid-color) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-color) 1px, transparent 1px);

  background-size:
    var(--grid-size) var(--grid-size),
    var(--grid-size) var(--grid-size);
}

.grid-trail,
.grid-glow {
  position: absolute;
  inset: 0;
  pointer-events: none;

  background-image:
    linear-gradient(to right, var(--grid-highlight-color) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-highlight-color) 1px, transparent 1px),
    var(--cross-highlight-image);

  background-size:
    var(--grid-size) var(--grid-size),
    var(--grid-size) var(--grid-size),
    var(--grid-size) var(--grid-size);
}

.grid-trail {
  z-index: 2;
  opacity: var(--trail-opacity);
  transition: opacity 420ms ease;

  mask-image: radial-gradient(
    circle 230px at var(--trail-x) var(--trail-y),
    black 0%,
    black 28%,
    transparent 78%
  );

  -webkit-mask-image: radial-gradient(
    circle 230px at var(--trail-x) var(--trail-y),
    black 0%,
    black 28%,
    transparent 78%
  );
}

.grid-glow {
  z-index: 3;
  opacity: var(--glow-opacity);
  transition: opacity 180ms ease;

  mask-image: radial-gradient(
    circle 190px at var(--mouse-x) var(--mouse-y),
    black 0%,
    black 38%,
    transparent 76%
  );

  -webkit-mask-image: radial-gradient(
    circle 190px at var(--mouse-x) var(--mouse-y),
    black 0%,
    black 38%,
    transparent 76%
  );
}

.grid-noise {
  position: absolute;
  inset: 0;
  z-index: 4;
  pointer-events: none;
  opacity: var(--cross-opacity);

  background-image: var(--cross-image);
  background-size: var(--grid-size) var(--grid-size);
}
</style>

<style>
.dark .interactive-grid,
.dark-mode .interactive-grid {
  --grid-color: rgba(255, 255, 255, 0.1);
  --grid-highlight-color: rgba(255, 255, 255, 0.52);
  --cross-opacity: 0.2;
  --cross-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg stroke='%23ffffff' stroke-width='1.2' stroke-linecap='round'%3E%3Cpath d='M0 0H6M54 0H60M0 60H6M54 60H60M0 0V6M60 0V6M0 54V60M60 54V60'/%3E%3C/g%3E%3C/svg%3E");
  --cross-highlight-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg stroke='%23ffffff' stroke-width='1.35' stroke-linecap='round'%3E%3Cpath d='M0 0H7M53 0H60M0 60H7M53 60H60M0 0V7M60 0V7M0 53V60M60 53V60'/%3E%3C/g%3E%3C/svg%3E");
}
</style>
