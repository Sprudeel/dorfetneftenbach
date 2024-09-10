<template>
  <span>
    <p class="ms:text-5xl osm:text-2xl font-bold text-black text-center">
      {{ number }}
    </p>
    <p class="text-black ms:text-xl osm:text-sm text-center">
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
