<script setup lang="ts">
defineProps<{ label: string }>()
</script>

<template>
  <svg viewBox="0 0 260 420" role="img" :aria-label="label" class="h-[260px] w-[160px] sm:h-[420px] sm:w-[260px]">
    <path d="M130 14C64 14 22 62 22 120c0 58 56 100 94 128h28c38-28 94-70 94-128C238 62 196 14 130 14Z" class="fill-snow" />
    <path d="M118 248h24l-5 14h-14Z" class="fill-flare" />
    <path d="M130 262v32M130 294l-26 30M130 294l26 30M104 324l20 46M156 324l-20 46" class="stroke-snow" stroke-width="2" fill="none" />
    <path d="M100 326c4-20 16-30 30-30s26 10 30 30Z" class="fill-flare" />
    <rect x="112" y="370" width="36" height="30" class="fill-snow" />
    <circle cx="130" cy="385" r="7" class="fill-space" />
  </svg>
</template>
