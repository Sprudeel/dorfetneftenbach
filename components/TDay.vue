<template>
  <div class="relative flex py-5 items-center">
    <div class="flex-grow border-t border-gray-400"></div>
    <span class="flex-shrink mx-4 text-gray-400">{{ props.day }}</span>
    <div class="flex-grow border-t border-gray-400"></div>
  </div>
</template>

<script setup>
  const props = defineProps({
    day: {
      type: String,
      required: true,
    },
  });
</script>

<style lang="scss" scoped></style>
