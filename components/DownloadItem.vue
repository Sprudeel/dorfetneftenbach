<template>
  <a
    class="osm:w-full ms:px-12 text-2xl font-sans cursor-pointer text-center rounded-md text-white bg-primary m-2 p-2"
    :href="'/files/' + link"
    target="_blank"
    :title="description"
  >
    {{ title }}
  </a>
</template>

<script setup>
  const props = defineProps({
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    link: {
      type: String,
      required: true,
    },
  });
</script>

<style lang="scss" scoped></style>
