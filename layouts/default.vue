<template>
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
      <li class="nav__link"><NuxtLink to="/vorstand">OK</NuxtLink></li>
      <li class="nav__link"><NuxtLink to="/galerie">Galerie</NuxtLink></li>
      <li class="nav__link">
        <NuxtLink to="/downloadbereich">Downloadbereich</NuxtLink>
      </li>
    </ul>
  </nav>

  <!-- Mobile Hamburger Menu -->
  <span
    v-if="showMenu"
    class="top-0 fixed grid place-items-center min-h-full z-50 min-w-full"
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
        <NuxtLink to="/vorstand" @click="showMenu = !showMenu">OK</NuxtLink>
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
  <div class="bg-secondary pb-16 px-16">
    <span class="flex flex-wrap justify-center p-4 gap-8 items-center">
      <img src="/img/okdorfet.svg" class="h-44" alt="" />
      <span class="text-3xl osm:text-2xl font-semibold"
        >Verein OK Dorfet Neftenbach</span
      >
    </span>
    <span class="flex justify-center text-2xl osm:text-lg mb-4"
      >mit der Unterstützung von</span
    >
    <span class="">
      <span class="flex justify-center font-bold text-5xl osm:text-lg mb-8"
        >Hauptsponsoren</span
      >
    </span>
    <span class="m-8">
      <span class="flex justify-center flex-wrap gap-8 items-center mb-8">
        <MainSponsor
          name="Appenzeller Bier"
          img="AppenzellerBier.png"
          link="https://appenzellerbier.ch/de/"
        />
        <MainSponsor
          name="Der Landbote"
          img="DerLandbote.png"
          link="https://www.landbote.ch/"
        />
        <MainSponsor
          name="Friho"
          img="Friho.png"
          link="https://www.friho.ch/"
        />
        <MainSponsor
          name="Gemeinde"
          img="Gemeinde.png"
          link="https://www.neftenbach.ch/de/"
        />
        <MainSponsor name="ZLB" img="ZLB.png" link="https://www.zlb.ch/" />
        <MainSponsor
          name="Zwiwo"
          img="Zwiwo.png"
          link="https://www.zwiwo.ch/"
        />
      </span>
    </span>
    <span class="flex justify-center font-bold text-2xl osm:text-lg mt-8 mb-4"
      >Hosting gesponsert von</span
    >
    <span class="flex justify-center flex-wrap gap-8 items-center">
      <Sponsor
        name="PBC World"
        img="PBC.png"
        link="https://shop.pbcworldag.ch/"
      />
    </span>
    <span class="flex justify-center font-bold text-2xl osm:text-lg mt-8"
      >weitere Sponsoren</span
    >
    <span class="mx-8">
      <span class="flex justify-center flex-wrap gap-8 items-center">
        <Sponsor
          name="AlbinMühle"
          img="AlbinMuehle.png"
          link="https://www.muehle-transporte.ch/"
        />
        <Sponsor
          name="AXA Neftenbach"
          img="AXANeftenbach.png"
          link="https://www.axa.ch/de/ueber-axa/standorte/agenturen/neftenbach_50002339.html"
        />
        <Sponsor
          name="cup&more"
          img="cupandmore.png"
          link="https://www.cupandmore.ch/"
        />
        <Sponsor
          name="Gelhaar"
          img="gelhaar.png"
          link="https://www.gehlhaar.ch/"
        />
        <Sponsor
          name="Heiniger AG"
          img="heiniger.png"
          link="https://www.e-heiniger.ch/"
        />
        <Sponsor
          name="Pneu-Shop Helfenstein"
          img="Helfenstein.png"
          link="https://www.pneu-helfenstein.ch/"
        />
        <Sponsor
          name="IrchelDrogerie"
          img="IrchelDrogerie.png"
          link="https://www.e-heiniger.ch/"
        />
        <Sponsor
          name="dieMobiliar"
          img="mobiliar.png"
          link="https://www.mobiliar.ch/"
        />
        <Sponsor
          name="Moser Gartengestaltung"
          img="moser.png"
          link="http://www.moser-gartengestaltung.ch/D/index.php"
        />
        <Sponsor
          name="Mökah"
          img="moekah.png"
          link="https://moekah.moekah-gruppe.ch/"
        />
        <Sponsor
          name="NadineSaxer"
          img="NadineSaxer.png"
          link="https://www.nadinesaxer.ch/"
        />
        <Sponsor name="NikHäne" img="NikHaene.png" link="https://nikhaene.ch/" />
        <Sponsor
          name="roth gerüste"
          img="rothgerueste.png"
          link="https://www.rothgerueste.ch/"
        />
        <Sponsor
          name="Schreinerei Gaull"
          img="Schreinerei_Gaull.png"
          link="https://www.schreinereigaull.ch/"
        />
        <Sponsor
          name="Sprenger Söhne AG"
          img="sprenger.png"
          link="https://www.sprenger-soehne.ch/"
        />
        <Sponsor
          name="Stähli Haustechnik AG"
          img="Staehli.png"
          link="https://www.staehli-haustechnik.ch/"
        />
        <Sponsor
          name="Toni Food"
          img="ToniFood.png"
          link="https://tonifood.ch/"
        />
        <Sponsor
          name="Weingut zum Frohof"
          img="WeingutFrohof.jpg"
          link="https://www.frohhof.ch/"
        />
        <Sponsor
          name="Zanolla AG"
          img="Zanolla.png"
          link="https://zanollaag.ch/"
        />
      </span>
    </span>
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
