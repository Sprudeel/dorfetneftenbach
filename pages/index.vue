<template>
  <p class="w-full text-center text-xl md:text-2xl px-8 md:px-32 pt-16">Die alle drei Jahre stattfindende Dorfet in Neftenbach ist ein besonderes Ereignis mit vielfältigen Aktivitäten für alle. Zuletzt fand sie im 2024 statt. Impressionen dazu finden Sie in der Galerie. Die Vorfreude für die</p>
  <div class="flex justify-center  py-8">

    <!-- Countdown -->
    <span class="" v-if="!countdown_done">
      <div class="flex gap-16 justify-center">
        <img class="md:block hidden w-36" src="/img/triangles.svg" alt="">
      <div class="flex flex-col gap-8">
        <span class="mx-auto text-center lg:text-6xl text-4xl text-black font-bold w-4/5 sm:w-3/4 shrink-0">
          Dorfet 2027
        </span>
        <span class="mx-auto text-center text-xl">die in </span>
        <span class="">
          <span class="flex gap-4 justify-center">
            <CountDownNumberMobile :number="days" description="Tage" />
            <span class="text-black text-3xl ms:text-2xl">:</span>
            <CountDownNumberMobile :number="hours" description="Stunden" />
            <span class="text-black ms:text-5xl text-2xl">:</span>
            <CountDownNumberMobile :number="minutes" description="Minuten" />
            <span class="text-black ms:text-5xl text-2xl">:</span>
            <CountDownNumberMobile :number="seconds" description="Sekunden" />
          </span>
        </span>
      </div>
      <img class="w-36 md:block hidden" src="/img/triangles_flip.svg" alt="">
    </div>
    <p class="w-full text-center text-xl md:text-2xl px-8 md:px-32 pt-12 pb-16">stattfindet ist schon da. Wir freuen uns Sie dann wieder Willkommen zu heissen.</p>
    </span>
  </div>
</template>

<script setup>
  useHead({
    title: "Dorfet Neftenbach",
    meta: [
      {
        name: "description",
        content:
          "Die Dorfet Neftenbach.",
      },
    ],
  });

  var countdown_done = ref(false);

  var days = ref("...");
  var hours = ref("...");
  var minutes = ref("...");
  var seconds = ref("...");
  // set the date we're counting down to (24th of May 2024 at 18:00)
  let countDownDate = new Date("May 28, 2027 18:00:00").getTime();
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
