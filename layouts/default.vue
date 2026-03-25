<template>
    <!-- Navigationsleiste Tablet / Laptop -->
    <div class="relative hidden md:block">
        

        <div :style="'background-image: url(/img/carousel/' +
                    Math.floor(Math.random() * 14 + 1) +
                    '.JPG'" class=" bg-img grid z-50">
            <nav
                class="flex align-middle  z-50 bg-[#00000051] justify-between p-8 items-center"
            >
            <NuxtLink to="/" class="no-pseudo"
      ><img src="/img/okdorfet.svg" class="h-32 z-10"
    /></NuxtLink>
                <ul class="md:flex hidden gap-12">
                    <li class="nav__link">
                        <NuxtLink to="/vorstand">OK</NuxtLink>
                    </li>
                    <li class="nav__link">
                        <NuxtLink to="/galerie">Galerie</NuxtLink>
                    </li>
                    <li class="nav__link">
                        <NuxtLink to="/downloadbereich"
                            >Downloadbereich</NuxtLink
                        >
                    </li>
                </ul>
            </nav>
            <div class="grow-1 bg-[#00000051] z-50 italic font-extrabold text-9xl p-8 text-white place-self-center text-center w-full mx-auto pb-24"><p>Dorfet Neftenbach</p></div>
        </div>
    </div>


    <!-- Navigationsleiste Mobile -->
    <div class="relative md:hidden block">
        

        <div :style="'background-image: url(/img/carousel/' +
                    Math.floor(Math.random() * 14 + 1) +
                    '.JPG'" class=" bg-img grid z-50">
            <nav
                class="flex align-middle  z-50 bg-[#00000051] justify-between p-8 items-center"
            >
            <NuxtLink to="/" class="no-pseudo"
      ><img src="/img/okdorfet.svg" class="h-32 w-screen z-10"
    /></NuxtLink>
    <span class="md:hidden block z-10">
        <Icon
            v-if="!showMenu"
            name="material-symbols:density-medium-rounded"
            color="white"
            size="32px"
            @click="showMenu = !showMenu"
        />
    </span>
            </nav>
            <div class="grow-1 bg-[#00000051] z-50 italic font-extrabold text-3xl p-8 text-white place-self-center text-center w-full mx-auto pb-24"><p>Dorfet Neftenbach</p></div>
        </div>
    </div>

    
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
                <NuxtLink to="/vorstand" @click="showMenu = !showMenu"
                    >OK</NuxtLink
                >
            </li>
            <li class="nav__link__mobile">
                <NuxtLink to="/galerie" @click="showMenu = !showMenu"
                    >Galerie</NuxtLink
                >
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
    <div class="bg-secondary pt-16 pb-16 px-16">
        <span
            class="flex justify-center font-bold text-2xl osm:text-lg mt-8 mb-4"
            >Hosting gesponsert von</span
        >
        <span class="flex justify-center flex-wrap gap-8 items-center">
            <Sponsor
                name="PBC World"
                img="PBC.png"
                link="https://shop.pbcworldag.ch/"
            />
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

.bg-img {
  background-size: cover;
  background-position: center;
}

.animate {
    animation: swoosh 2s forwards;
}

.bg-carousel {
    background-image: url("/img/carousel/1.JPG");
}

.animate-reverse {
    animation: swoosh 2s reverse forwards;
}
.no-pseudo::after {
    content: none;
}
</style>
