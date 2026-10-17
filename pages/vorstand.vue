<template>
  <div class="bg-secondary px-16">
    <h1 class="sm:text-lg md:text-3xl font-bold pt-8 ml-6">
      Das Organisationskomitee der Dorfet Neftenbach
    </h1>
    <div
      class="mx-8 flex place-items-center justify-center mt-16 flex-wrap gap-8"
    >
      <OKMember
        name="Toni De Cesaris"
        role="Präsident"
        mail="presi(ät)dorfetneftenbach.ch"
        img="Toni"
      />
      <OKMember
        name="Pascal Schafer"
        role="Finanzen"
        mail="finanzen(ät)dorfetneftenbach.ch"
        img="Pascal"
      />
      <OKMember
        name="Michèle Güttinger"
        role="Administration"
        mail="admin(ät)dorfetneftenbach.ch"
        img="Michele"
      />
      <OKMember
        name="Stefan Schaub"
        role="Logistik"
        mail="logistik(ät)dorfetneftenbach.ch"
        img="Stefan"
      />
      <OKMember
        name="Res Vögele"
        role="Logistik Stv."
        mail="logistik.stv(ät)dorfetneftenbach.ch"
        img="Res"
      />
      <OKMember
        name="Philipp Roger"
        role="Sicherheit & Verkehr"
        mail="verkehr(ät)dorfetneftenbach.ch"
        img="Philipp"
      />
      <OKMember
        name="Felix Dammann"
        role="Werbung"
        mail="werbung(ät)dorfetneftenbach.ch"
        img="KeinBild"
      />
      <OKMember
        name="Léonard Schafer"
        role="IT"
        mail="it(ät)dorfetneftenbach.ch"
        img="KeinBild"
      />
    </div>
  </div>
</template>

<script setup>
  useHead({
    title: "Vorstand - Dorfet Neftenbach 2024",
    meta: [
      {
        name: "description",
        content:
          "Das Organisationskomitee der Dorfet Neftenbach 2024 stellt sich vor.",
      },
    ],
  });
</script>
