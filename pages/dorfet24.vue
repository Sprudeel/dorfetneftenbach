<template>
  <div class="bg-primary pt-8">
    <div class="mx-8 flex place-items-center justify-center flex-wrap gap-8">
      <div class="flex gap-8 pb-8">
        <span class="w-32 hidden lg:block">
          <img src="/img/nefti_rockt.svg" />
        </span>
        <span class="text-accent text-5xl font-bold truncate p-4 self-center"
          >Festprogramm</span
        >
      </div>
      <br />
      <!-- Wichtige Informationen -->
      <div class="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
        <!-- Festzeiten -->
        <FPBox col="1" row="1" title="Festzeiten">
          <FPSubtitle>Fr 24. Mai 18:00 - 02:00 </FPSubtitle>
          <FPSubtitle>Sa 25. Mai 11:00 - 04:00 </FPSubtitle>
          <FPSubtitle>So 26. Mai 10:30 - 20:00 </FPSubtitle>
        </FPBox>
        <!-- Festbüro -->
        <FPBox col="1" row="1" title="Festbüro" class="xl:hidden">
          <FPText
            >Die Sanität, das Fest- und Fundbüro kann zu den Festzeiten in der
            MZH Auenrain gefunden werden oder per 079 287 91 34 kontaktiert
            werden.
          </FPText>
        </FPBox>
        <!-- cup&more -->
        <FPBox col="2" row="1" title="Wiederverwenden statt verschwenden">
          <div class="grid md:grid-cols-3">
            <FPText class="col-span-2"
              >Gemeinsam mit cup&more wird an dieser Dorfet ausschliesslich
              Mehrweggeschirr verwendet. Geniesse wie gewohnt das kulinarische
              Angebot und bring am Schluss dein Geschirr wieder, um dein Depot
              zurück zu erhalten. Lass uns gemeinsam etwas Gutes für die Umwelt
              tun
            </FPText>
            <img
              class="w-48 mx-auto self-center"
              src="/img/sponsors/normal/cupandmore.png"
              alt=""
            />
          </div>
        </FPBox>
        <!-- Festbüro -->
        <FPBox col="1" row="1" title="Festbüro" class="hidden xl:block">
          <FPText
            >Die Sanität, das Fest- und Fundbüro kann zu den Festzeiten in der
            MZH Auenrain gefunden werden oder per 079 287 91 34 kontaktiert
            werden.
          </FPText>
        </FPBox>
        <!-- Festkarte -->
        <FPBox col="2" row="1" title="Festkarte">
          <FPText
            >Neu gibt es zusätzlich zum physischen Festplan noch eine digitale
            Version. Mit Livestandort und Suchfunktion lässt sich nun alles ganz
            einfach finden!
          </FPText>
          <a
            href="https://dev.map.dorfetneftenbach.lchsd.ch/"
            target="_blank"
            class=""
          >
            <iframe
              src="https://dev.map.dorfetneftenbach.lchsd.ch/"
              frameborder="0"
              class="w-full h-96 pt-4 pointer-events-none"
            ></iframe>
          </a>
        </FPBox>
        <!-- Liveticker -->
        <FPBox
          col="2"
          row="1"
          title="Was geschieht wann?"
          class="overflow-scroll overflow-x-hidden h-128"
        >
          <div>
            <TDay day="Freitag" />
            <TItem
              title="Eröffnung Dorfet"
              loc="Riesenrad Chilbi"
              date="Freitag, 18:00 - 19:00"
            />
            <TItem
              title="Eröffnung Dorfet"
              loc="Riesenrad Chilbi"
              date="Freitag, 18:00 - 19:00"
            />
            <TDay day="Samstag" />
            <TItem
              title="Eröffnung Dorfet"
              loc="Riesenrad Chilbi"
              date="Freitag, 18:00 - 19:00"
            />
            <TItem
              title="Eröffnung Dorfet"
              loc="Riesenrad Chilbi"
              date="Freitag, 18:00 - 19:00"
            />
            <TDay day="Sonntag" />
            <TItem
              title="Eröffnung Dorfet"
              loc="Riesenrad Chilbi"
              date="Freitag, 18:00 - 19:00"
            />
            <TItem
              title="Eröffnung Dorfet"
              loc="Riesenrad Chilbi"
              date="Freitag, 18:00 - 19:00"
            />
          </div>
        </FPBox>
      </div>
      <!-- NICE TO KNOW -->
      <span class="self-center text-accent text-5xl pb-8 font-bold"
        >Nice to Know</span
      >
    </div>
    <div
      class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mx-8 pb-16"
    >
      <!-- CHILBI -->
      <FPBox col="1" row="1" title="" class="md:order-1 xl:order-1">
        <img src="/img/sponsors/normal/zanolla.png" alt="" />
        <FPSubtitle>Gratis Chilbi für Kinder</FPSubtitle>
        <FPText>
          Speziell für unsere kleinen Gäste fahren sämtliche Bahnen auf dem
          Festareal am
          <br />
          <span class="font-bold">So, 26. Mai von 10.30 - 11.00 gratis! </span>
          <br />
          Herzlichen Dank für diese grosszügige Geste!
        </FPText>
      </FPBox>
      <!-- BUS -->
      <FPBox
        col="2"
        row="1"
        title="Extra Busfahrten"
        class="relative md:order-3 xl:order-2"
      >
        <Icon
          name="mdi:bus"
          color="black"
          size="48"
          class="absolute top-8 right-8"
        />
        <FPSubtitle class="mt-6"
          >Extrakurs: Neftenbach - Riet - Aesch - Hettlingen</FPSubtitle
        >
        <FPText>
          Fr 24. Mai: ab Neftenbach, alte Post: &emsp;
          <span class="font-bold">23:35 &emsp; 00:35 &emsp; 01:35</span>
        </FPText>
        <br />
        <FPText>
          Sa 25. Mai: ab Neftenbach, alte Post: &emsp;
          <span class="font-bold"
            >23:35 &emsp; 00:35 &emsp; 01:35 &emsp; 02:35</span
          >
        </FPText>

        <FPSubtitle class="mt-8"
          >Extrakurs: Neftenbach - Wülflingen - Winterthur HB</FPSubtitle
        >
        <FPText>
          Fr 24. Mai: ab Neftenbach, alte Post: &emsp;
          <span class="font-bold">01:00 &emsp; 02:00</span>
        </FPText>
        <br />
        <FPText>
          Sa 25. Mai: ab Neftenbach, alte Post: &emsp;
          <span class="font-bold">01:00 &emsp; 02:00 &emsp; 03:00</span>
        </FPText>
      </FPBox>
      <!-- CHASPERLI -->
      <FPBox
        col="1"
        row="2"
        title="Chasperlitheater"
        class="relative md:row-span-3 xl:row-span-2 md:order-4 xl:order-3"
      >
        <FpText
          >Chasperellas spielen an unserer Dorfet in Neftenbach für unese
          kleinen Festbesucher und Festbesucherinnen zwei
          Chasperlitheater</FpText
        >
        <hr class="my-4" />
        <img src="/img/fp/Hexenhuus.jpg" class="w-48 mx-auto" alt="" />
        <div class="mx-auto text-center">
          <FpText class="font-bold">Dä Chasperli und Zauberblueme</FpText>
          <br />
          <FpText>Samstag 14.00 Uhr und 16.00 Uhr</FpText>
        </div>

        <hr class="my-4" />
        <img src="/img/fp/Hexenhuus.jpg" class="w-48 mx-auto" alt="" />
        <div class="mx-auto text-center">
          <FpText class="font-bold">Dä Tüüfel Luuspelz und s'Pilzfrauel</FpText>
          <br />
          <FpText>Sonntag 14.00 Uhr und 16.00 Uhr</FpText>
        </div>
        <hr class="my-4" />
        <div class="mx-auto text-center">
          <FpText class="font-bold"
            ><Icon name="ic:location-on" color="black" class="icon" /> Turnhalle
            Drei Linden</FpText
          >
          <br />
          <FpText class="font-bold"
            ><Icon name="humbleicons:money" color="black" class="icon" /> CHF
            5.00 pro Person</FpText
          >
          <br />
          <FpText
            >Kein Vorverkauf, freie Platzwahl Das Kasperlistück dauert ca. 25
            min</FpText
          >
        </div>
      </FPBox>
      <!-- QUILT -->
      <FPBox
        col="2"
        row="1"
        title="Ausstellung Neftiquilter"
        class="relative md:order-8 xl:order-4 xl:row-span-1"
      >
        <img
          src="/img/fp/Neftiquilter-Logo.png"
          class="absolute w-32 right-5 bottom-5"
          alt=""
        />
        <FpText
          >Lassen Sie sich von den üppigen Farben und den phantasievollen Formen
          unserer textilen Kunstwerke begeistern. Wir zeigen neben der
          Hauptausstellung zwei Sonderschauen zu bestimmten Themen.</FpText
        >
        <br /><br />
        <FpText
          >Auch dieses Mal können Sie wieder eine Quiltdecke gewinnen. Besuchen
          Sie unsere Ausstellung und mit etwas Glück gehört dieses schöne Werk
          Ihnen.</FpText
        ><br /><br />
        <FpText
          >Die Ausstellung mit einer Kaffee-Ecke findet wieder in der
          Mehrzweckhalle Auenrain im Primarschulhaus statt.</FpText
        ><br /><br />
        <FpText
          >Unsere Öffnungszeiten sind: <br />
          Freitag 18:00 - 22:00 Uhr <br />
          Samstag 11:00 - 22:00 Uhr <br />
          Sonntag 10:30 - 18:00 Uhr</FpText
        >
      </FPBox>
      <!-- KIRCHE -->
      <FPBox
        col="1"
        row="2"
        title='"Die Kugel rollt..."'
        class="relative md:order-5 xl:row-span-2 xl:order-4"
      >
        <FpText
          >Sonntag 26. Mai <br />
          Ökumenischer Dorfet-Gottesdienst <br />
          Beginn: 10.00 Uhr Kirchenplatz, bei Regen in der Kirche</FpText
        >
        <br /><br />
        <FpText
          >Im Normalfall rollt die Kugel des Lebens. Manchmal rollt die Kugel
          aber nicht oder fällt aus der Bahn. Wie gestalten wir unser buntes
          Leben?</FpText
        ><br /><br />
        <FpText
          >Der ökumenische Gottesdienst wird geleitet von Pfarrerin Barbara von
          Arburg und Pfarrer Andreas Goerlich, reformierte Kirche Neftenbach,
          Carolin Suhling, katholische Kirche und Pastor Wilf Gasser,
          Mosaikkirche. Musikalische Unterstützung durch die Band der
          Mosaikkirche.</FpText
        ><br /><br />
        <FpText>Wir freuen uns auf viele Besucher.</FpText>
      </FPBox>
      <!-- JUGENDSCHUTZ -->
      <FPBox
        col="2"
        row="1"
        title="Jugendschutz"
        class="md:order-2 md:col-span-1 xl:row-span-1 xl:col-span-2 xl:order-5"
      >
        <FpText
          >Die Organisatoren haben sich verpflichtet, Kinder und Jugendliche vor
          Alkoholmissbrauch zu schützen. Anstelle einer aufwändigen Ausweis-
          kontrolle können sich die Jugendlichen bei allen Festwirtschaften
          einmal ausweisen und erhalten einen farbigen Festbändel. Für die
          Festwirtschaftsbetreiber ist es somit einfacher, die Jugendlichen
          stufengerecht zu bewirten, d.h. Bier und Wein ab Geburtsdatum 24. Mai
          2008 und Alkoholkonsum auf eigene Ver- antwortung ab Geburtsdatum 24.
          Mai 2006.</FpText
        >
      </FPBox>
      <!-- SOCIAL -->
      <FPBox
        col="1"
        row="2"
        title="Soziale Medien"
        class="relative md:order-6 xl:order-8"
      >
        <FpText
          >Folge uns neu auch auf Instagram und Facebook, um nichts mehr zu
          verpassen!</FpText
        >
        <br />
        <br />
        <div>
          <FpText class="flex items-center justify-center">
            <Icon name="cib:instagram" class="icon" size="24" /><span
              >&emsp;
              <NuxtLink to="https://www.instagram.com/dorfetneftenbach/"
                >@dorfetneftenbach</NuxtLink
              ></span
            ></FpText
          >
        </div>

        <div>
          <FpText class="flex items-center justify-center">
            <Icon name="cib:facebook" class="icon" size="24" /><span
              >&emsp;
              <NuxtLink
                to="https://www.facebook.com/profile.php?id=61557693222085"
                >Dorfet Neftenbach</NuxtLink
              ></span
            ></FpText
          >
        </div>
      </FPBox>
    </div>
  </div>
</template>

<script setup>
  useHead({
    title: "Dorfet Neftenbach 2024",
    meta: [
      {
        name: "description",
        content:
          "Alle wichtigen Informationen zur Dorfet Neftenbach 2024 auf einen Blick.",
      },
    ],
  });
</script>

<style scoped>
  .icon {
    vertical-align: -2px;
  }
</style>
