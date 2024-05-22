<template>
  <div :class="props.current & today ? 'font-bold' : 'text-black'">
    <div class="pb-4" v-if="!props.finished">
      <div class="md:flex justify-between items-end">
        <span class="text-3xl">{{ props.title }}</span>
        <span class="text-2xl cursor-pointer"
          ><br class="sm:block md:hidden"/><Icon name="ic:location-on" color="black" class="icon" />{{
            props.loc
          }}</span
        >
      </div>
      <div class="text-gray-900">{{ props.date }}</div>
    </div>
  </div>
</template>

<script setup>
  const day = new Date().getDate();
  const props = defineProps({
    title: {
      type: String,
      required: true,
    },
    loc: {
      type: String,
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
    map: {
      type: String,
      required: true,
    },
    today: {
      type: Boolean,
      required: true,
    },
    current: {
      type: Boolean,
      required: true,
    },
    finished: {
      type: Boolean,
      required: true,
    },
  });
</script>

<style scoped>
  .icon {
    vertical-align: -2px;
  }
</style>
