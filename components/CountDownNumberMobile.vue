<template>
  <span>
    <p class="ms:text-5xl osm:text-3xl font-bold text-accent text-center">
      {{ number }}
    </p>
    <p class="text-white ms:text-xl osm:text-sm text-center">
      {{ description }}
    </p>
  </span>
</template>

<script setup>
  const props = defineProps({
    number: {
      required: true,
    },
    description: {
      required: true,
    },
  });
</script>
