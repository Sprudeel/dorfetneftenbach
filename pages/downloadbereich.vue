<template>
  <div class="p-4 bg-secondary">
    <p class="text-4xl font-semibold my-4">Downloadbereich</p>
    <p class="text-3xl mx-4 my-2">Anmeldeformulare</p>
    <div class="mx-8 lg:mx-16 flex items-center osm:flex-col flex-wrap gap-2">
      <DownloadItem
        title="Anmeldung Dorfet 2024"
        description="Anmeldeformular für die Dorfet Neftenbach 2024"
        link="Anmeldeformular Dorfet Neftenbach_2024.pdf"
      />
      <DownloadItem
        title="Angaben Festprogramm"
        description="Formular für die Angaben die ins Festprogramm sollen"
        link="Angaben Festprogramm.pdf"
      />
    </div>
    <p class="text-3xl mx-4 my-2">Formulare cup&more</p>
    <div class="mx-8 lg:mx-16 flex items-center osm:flex-col flex-wrap gap-2">
      <DownloadItem
        title="Sortiment cup&more"
        description="Das ganze Sortiment von cup&more"
        link="Sortiment Cup and More.pdf"
      />
      <DownloadItem
        title="Bestellformular cup&more"
        description="Das definitive Bestellformular von cup&more"
        link="Bestellformular.pdf"
      />
      <DownloadItem
        title="Merkblatt cup&more"
        description="Merkblatt zu cup&more"
        link="Merkblatt.pdf"
      />
    </div>
  </div>
</template>

<script setup>
  useHead({
    title: "Downloadbereich - Dorfet Neftenbach 2024",
    meta: [
      {
        name: "description",
        content: "Alle wichtigen Sachen an einem Ort zum herunterladen.",
      },
    ],
  });
</script>

<style lang="scss" scoped></style>
