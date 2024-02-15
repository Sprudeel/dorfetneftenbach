<template>
  <div>
    <div class="">
      <div class="w-52">
        <img
          class="shadow-2xl"
          :src="'/img/ok/' + props.img + '.jpg'"
          :alt="props.name"
        />
      </div>
      <div class="ml-1 mt-2 mr-2">
        <h3 class="text-2xl font-semibold">{{ props.name }}</h3>
        <span class="">
          <span class="text-lg">{{ props.role }}</span>
          <br />
          <span class="text-md">
            <Icon
              class="icon-align"
              name="octicon:mail-16"
              color=""
              width="18"
              height="18"
            />
            <span class="ml-2 text-sm"> {{ props.mail }}</span>
          </span>
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
  const props = defineProps({
    name: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      required: true,
    },
    mail: {
      type: String,
      required: true,
    },
    img: {
      type: String,
      required: true,
    },
  });
</script>

<style lang="scss" scoped></style>
