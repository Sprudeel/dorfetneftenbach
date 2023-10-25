<template>
  <div class="flex justify-center bg-[#1C4654] h-screen">
    <div class="flex gap-8">
      <span class="self-center basis-2/4">
        <img src="/img/dorfet24.png" class="max-w-1/2" />
      </span>
      <span class="self-center">
        <p class="text-white text-2xl mb-2">Noch</p>
        <p class="my-8">
          <span class="countdown-number"> {{ days }} </span>
          <span class="countdown-text"> Tage </span>
        </p>
        <p class="my-8">
          <span class="countdown-number"> {{ hours }} </span>
          <span class="countdown-text"> Stunden </span>
        </p>
        <p class="my-8">
          <span class="countdown-number"> {{ minutes }} </span>
          <span class="countdown-text"> Minuten </span>
        </p>
        <p class="my-8">
          <span class="countdown-number"> {{ seconds }} </span>
          <span class="countdown-text"> Sekunden </span>
        </p>
      </span>
    </div>
  </div>
</template>

<script setup>
  var days = ref("...");
  var hours = ref("...");
  var minutes = ref("...");
  var seconds = ref("...");
  // set the date we're counting down to (24th of May 2024 at 18:00)
  let countDownDate = new Date("May 24, 2024 18:00:00").getTime();
  setInterval(() => {
    let now = new Date().getTime();
    let distance = countDownDate - now;

    days.value = Math.floor(distance / (1000 * 60 * 60 * 24));
    hours.value = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    minutes.value = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    seconds.value = Math.floor((distance % (1000 * 60)) / 1000);

    if (distance < 0) {
      clearInterval(x);
      console.log("Irgendetwas lief schief!");
    }
  }, 1000);
</script>

<style scoped></style>
