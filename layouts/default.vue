<template>
  <!-- Hintergrund, falls Bildschirm sehr breit ist -->
  <div class="absolute top-0 left-0 h-screen w-screen bg-secondary -z-10"></div>

  <!-- Navigationsleiste -->
  <nav
    class="flex align-middle justify-between bg-primary p-4 md:px-8 items-center drop-shadow-xl"
  >
    <NuxtLink to="/" class="no-pseudo"
      ><img src="/img/nefti_rockt.svg" class="h-12"
    /></NuxtLink>
    <span class="md:hidden block">
      <Icon
        v-if="!showMenu"
        name="material-symbols:density-medium-rounded"
        color="#C0B298"
        size="32px"
        @click="showMenu = !showMenu"
      />
    </span>
    <ul class="md:flex hidden gap-12">
      <li class="nav__link"><NuxtLink to="/dorfet24">Dorfet 2024</NuxtLink></li>
      <li class="nav__link"><NuxtLink to="/vorstand">Vorstand</NuxtLink></li>
      <li class="nav__link"><NuxtLink to="/galerie">Galerie</NuxtLink></li>
      <li class="nav__link">
        <NuxtLink to="/downloadbereich">Downloadbereich</NuxtLink>
      </li>
    </ul>
  </nav>

  <!-- Mobile Hamburger Menu -->
  <span
    v-if="showMenu"
    class="top-0 fixed grid place-items-center min-h-full min-w-full"
  >
    <Icon
      v-if="showMenu"
      name="material-symbols:close-rounded"
      color="#1C4654"
      size="32px"
      class="absolute top-6 right-6 z-20"
      @click="showMenu = !showMenu"
    />
    <span
      class="absolute bg-secondary top-4 w-12 h-12 right-4 rounded-full z-0"
      :class="transition"
    ></span>
    <ul class="flex flex-col gap-12 items-center z-10">
      <li class="nav__link__mobile">
        <NuxtLink to="/dorfet24" @click="showMenu = !showMenu"
          >Dorfet 2024</NuxtLink
        >
      </li>
      <li class="nav__link__mobile">
        <NuxtLink to="/vorstand" @click="showMenu = !showMenu"
          >Vorstand</NuxtLink
        >
      </li>
      <li class="nav__link__mobile">
        <NuxtLink to="/galerie" @click="showMenu = !showMenu">Galerie</NuxtLink>
      </li>
      <li class="nav__link__mobile">
        <NuxtLink to="/downloadbereich" @click="showMenu = !showMenu"
          >Downloadbereich</NuxtLink
        >
      </li>
    </ul>
  </span>

  <!-- Content -->
  <slot />

  <!-- Sponsor Section -->
  <div class="bg-secondary w-full">
    <span class="flex flex-wrap justify-center p-4 gap-8 items-center">
      <img src="/img/okdorfet.svg" class="h-32" alt="" />
      <span class="text-3xl osm:text-2xl font-semibold"
        >Verein OK Dorfet Neftenbach</span
      >
    </span>
    <!-- <span class="flex justify-center text-2xl osm:text-lg"
      >mit der Unterstützung von</span
    > -->
  </div>
</template>

<script setup lang="ts">
  const showMenu: Ref<boolean> = ref(false);

  const transition = computed(() => {
    return showMenu.value ? "animate" : "animate-reverse";
  });
</script>

<style scoped>
  @keyframes swoosh {
    0% {
      transform: scale(0);
    }
    100% {
      transform: scale(100);
    }
  }

  .animate {
    animation: swoosh 2s forwards;
  }

  .animate-reverse {
    animation: swoosh 2s reverse forwards;
  }
  .no-pseudo::after {
    content: none;
  }
</style>
