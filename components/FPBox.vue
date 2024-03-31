<template>
  <div
    :class="
      'pt-8 pb-8 font-medium px-8 bg-secondary rounded-md drop-shadow-lg ofp:col-span-2 col-span-' +
      props.col +
      ' row-span-' +
      props.row
    "
  >
    <h1 v-if="props.title" class="lg:text-4xl text-2xl pb-4">
      {{ props.title }}
    </h1>
    <slot />
  </div>
</template>

<script setup>
  const props = defineProps({
    col: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: false,
    },
    row: {
      type: String,
      required: true,
    },
  });
</script>
