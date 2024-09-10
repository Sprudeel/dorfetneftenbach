<template>
  <div class="bg-secondary p-12">

    <p class="text-5xl font-bold text-center mb-8">Galerie 2024</p>
    <div class="flex justify-center">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <NuxtImg 
          class="" src="/img/gallery/4.JPG" />
          <NuxtImg 
          class="" src="/img/gallery/2.JPG" />
          <NuxtImg 
          class="" src="/img/gallery/3.JPG" />
          <NuxtImg
          class="md:row-span-2 md:col-span-2" src="/img/gallery/1.JPG" />
          <NuxtImg 
          class="" src="/img/gallery/5.JPG" />
          <NuxtImg 
          class="" src="/img/gallery/6.JPG" />
          <NuxtImg 
          class="" src="/img/gallery/7.JPG" />
          <NuxtImg 
          class="" src="/img/gallery/8.JPG" />
          <NuxtImg 
          class="" src="/img/gallery/9.JPG" />
          <NuxtImg 
          class="md:row-span-3" :modifiers="{ rotate: null }" src="/img/gallery/12.png" />
          <NuxtImg 
          class="" src="/img/gallery/13.JPG" />
          <NuxtImg 
          class="row-span-3" :modifiers="{ rotate: null }" src="/img/gallery/16.JPG" />
          <NuxtImg 
          class="" src="/img/gallery/14.JPG" />
          <NuxtImg 
          class="" src="/img/gallery/15.JPG" />
          <NuxtImg 
          class="" src="/img/gallery/17.JPG" />

          <NuxtImg 
          class="" src="/img/gallery/11.JPG" />
          <NuxtImg 
          class="" src="/img/gallery/10.JPG" />
          <NuxtImg 
          class="my-auto" src="/img/gallery/18.JPG" />
          <NuxtImg 
          class="" src="/img/gallery/20.JPG" />
          <NuxtImg 
          class="" src="/img/gallery/19.JPG" />
      </div>
    </div>
  </div>
</template>

<script setup>
  useHead({
    title: "Galerie - Dorfet Neftenbach 2024",
    meta: [
      {
        name: "description",
        content: "Fotos von der Dorfet Neftenbach 2024",
      },
    ],
  });
</script>
