<template>
  <div class="w-44 cursor-pointer">
    <a :href="props.link" target="_blank">
      <img
        class=""
        :src="'/img/sponsors/normal/' + props.img"
        :alt="props.name"
      />
    </a>
  </div>
</template>

<script setup>
  const props = defineProps({
    name: {
      type: String,
      required: true,
    },
    img: {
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
