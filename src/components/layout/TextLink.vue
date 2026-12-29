<script setup lang="ts">
import { RouterLink } from 'vue-router'

defineProps<{ to: string }>()
</script>

<template>
  <RouterLink :to="to" class="link inline-block py-2.5 text-[18px] font-bold"><slot /></RouterLink>
</template>
