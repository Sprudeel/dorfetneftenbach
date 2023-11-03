<template>
  <nav
    class="flex align-middle justify-between bg-primary p-4 md:px-8 items-center drop-shadow-xl"
  >
    <NuxtLink to="/"><img src="/img/nefti_rockt.svg" class="h-12" /></NuxtLink>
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
      <li class="nav__link"><NuxtLink to="/dorfet24">Vorstand</NuxtLink></li>
      <li class="nav__link"><NuxtLink to="/dorfet24">Galerie</NuxtLink></li>
      <li class="nav__link">
        <NuxtLink to="/dorfet24">Downloadbereich</NuxtLink>
      </li>
    </ul>
  </nav>
  <span
    v-if="showMenu"
    class="absolute top-0 grid place-items-center min-h-full min-w-full overflow-clip"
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
        <NuxtLink to="/dorfet24" @click="showMenu = !showMenu"
          >Vorstand</NuxtLink
        >
      </li>
      <li class="nav__link__mobile">
        <NuxtLink to="/dorfet24" @click="showMenu = !showMenu"
          >Galerie</NuxtLink
        >
      </li>
      <li class="nav__link__mobile">
        <NuxtLink to="/dorfet24" @click="showMenu = !showMenu"
          >Downloadbereich</NuxtLink
        >
      </li>
    </ul>
  </span>
  <slot />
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
</style>
