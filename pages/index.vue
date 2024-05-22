<template>
  <div class="flex justify-center bg-[#1C4654] py-8">
    <div v-if="countdown_done" class="flex flex-col items-center">
      <img src="/img/dorfet24.png" class="w-2/5 mx-auto" />
      <span class="text-accent text-4xl font-bold text-center"
        >Die Dorfet hat begonnen!
      </span>
      <span class="text-accent text-2xl font-bold mt-2">auf zum </span>
      <NuxtLink
        to="dorfet24"
        class="text-white font-bold text-4xl py-3 px-4 m-4 bg-accent rounded-lg"
      >
        Festprogramm
      </NuxtLink>
    </div>
    <!-- Big Countdown -->
    <span class="hidden md:block" v-if="!countdown_done">
      <div class="flex flex-wrap gap-8">
        <span class="self-center w-2/4 shrink-0">
          <img src="/img/dorfet24.png" class="shrink-0" />
        </span>
        <span class="self-center w-1/3 relative">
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
    </span>

    <!-- Small Countdown -->
    <span class="md:hidden block" v-if="!countdown_done">
      <div class="flex flex-col gap-8">
        <span class="self-center w-4/5 sm:w-3/4 shrink-0">
          <img src="/img/dorfet24.png" class="shrink-0" />
        </span>
        <span class="">
          <span class="flex gap-4 justify-center">
            <CountDownNumberMobile :number="days" description="Tage" />
            <span class="text-white text-3xl ms:text-5xl">:</span>
            <CountDownNumberMobile :number="hours" description="Stunden" />
            <span class="text-white ms:text-5xl text-3xl">:</span>
            <CountDownNumberMobile :number="minutes" description="Minuten" />
            <span class="text-white ms:text-5xl text-3xl">:</span>
            <CountDownNumberMobile :number="seconds" description="Sekunden" />
          </span>
        </span>
      </div>
    </span>
  </div>
</template>

<script setup>
  useHead({
    title: "Dorfet Neftenbach 2024",
    meta: [
      {
        name: "description",
        content:
          "Die Dorfet Neftenbach geht in die nächste Runde. Vom 24. bis 26. Mai 2024 lassen wir die Feststimmung steigen!",
      },
    ],
  });

  var countdown_done = ref(false);

  var days = ref("...");
  var hours = ref("...");
  var minutes = ref("...");
  var seconds = ref("...");
  // set the date we're counting down to (24th of May 2024 at 18:00)
  let countDownDate = new Date("May 21, 2024 18:00:00").getTime();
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
      countdown_done = true;
    }
  }, 1000);
</script>

<style scoped></style>
