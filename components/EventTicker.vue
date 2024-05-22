<template>
  <FPBox
    col="2"
    row="1"
    title="Was geschieht wann?"
    class="overflow-scroll overflow-x-hidden h-128"
  >
    <div v-if="day <= 24">
      <TDay day="Freitag" />
      <TItem
        v-for="event in events.friday"
        :title="event.title"
        :loc="event.loc"
        :date="event.date"
        :map="event.map"
        :today="day == 24 ? true : false"
        :current="event.start <= clock ? true : false"
        :finished="event.end <= clock && day == 24 ? true : false"
      />
    </div>
    <div v-if="day <= 25">
      <TDay day="Samstag" />
      <TItem
        v-for="event in events.saturday"
        :title="event.title"
        :loc="event.loc"
        :date="event.date"
        :map="event.map"
        :today="day == 25 ? true : false"
        :current="event.start <= clock ? true : false"
        :finished="event.end <= clock && day == 25 ? true : false"
      />
    </div>
    <div v-if="day <= 26">
      <TDay day="Sonntag" />
      <TItem
        v-for="event in events.sunday"
        :title="event.title"
        :loc="event.loc"
        :date="event.date"
        :map="event.map"
        :today="day == 26 ? true : false"
        :current="event.start <= clock ? true : false"
        :finished="event.end <= clock && day == 26 ? true : false"
      />
    </div>
  </FPBox>
</template>

<script lang="ts" setup>
  const day = new Date().getDate();
  const hours = new Date().getHours();
  const minutes = new Date().getMinutes();
  const clock = hours + ":" + minutes;
  const events = {
    friday: [
      {
        title: "Neuzuzüger Apero",
        loc: "Mainstage",
        map: "Mainstage",
        date: "Freitag, 18:00 - 19:00",
        start: "18:00",
        end: "19:00",
      },
      {
        title: "Alien Bubblegum",
        loc: "Mainstage",
        map: "Mainstage",
        date: "Freitag, 19:00 - 20:30",
        start: "19:00",
        end: "20:30",
      },
      {
        title: "Ginny Loon",
        loc: "Endstation Männerriege",
        map: "Endstation Männerriege",
        date: "Freitag, 20:00 - 22:00",
        start: "20:00",
        end: "22:00",
      },
      {
        title: "DJ Hubi",
        loc: "Wein-Lounge",
        map: "Wein-Lounge",
        date: "Freitag, 20:00 - 22:00",
        start: "20:00",
        end: "22:00",
      },
      {
        title: "DJ MiB",
        loc: "Wagenschenke",
        map: "Wagenschenke",
        date: "Freitag, 20:00 - 00:00",
        start: "20:00",
        end: "00:00",
      },
      {
        title: "Turnfestparty",
        loc: "Turnerinnen-Bar",
        map: "Turnerinnen-Bar",
        date: "Freitag, 20:00 - 00:00",
        start: "20:00",
        end: "00:00",
      },
      {
        title: "The Crocks",
        loc: "Mainstage",
        map: "Mainstage",
        date: "Freitag, 20:30 - 22:30",
        start: "20:30",
        end: "22:30",
      },
      {
        title: "JDOB",
        loc: "Mainstage",
        map: "Mainstage",
        date: "Freitag, 22:30 - 23:30",
        start: "22:30",
        end: "23:30",
      },
      {
        title: "Ramsal",
        loc: "Mainstage",
        map: "Mainstage",
        date: "Freitag, 23:30 - 01:00",
        start: "23:30",
        end: "00:00",
      },
    ],
    saturday: [
      {
        title: "DJ MiB",
        loc: "Wagenschenke",
        map: "Wagenschenke",
        date: "Freitag, 00:00 - 02:00",
        start: "00:00",
        end: "02:00",
      },
      {
        title: "Ramsal",
        loc: "Mainstage",
        map: "Mainstage",
        date: "Samstag, 00:00 - 01:00",
        start: "00:00",
        end: "01:00",
      },
      {
        title: "Turnfestparty",
        loc: "Turnerinnen-Bar",
        map: "Turnerinnen-Bar",
        date: "Samstag, 00:00 - 02:00",
        start: "00:00",
        end: "02:00",
      },
      {
        title: "Luca Steam",
        loc: "Mainstage",
        map: "Mainstage",
        date: "Samstag, 01:00 - 02:00",
        start: "01:00",
        end: "02:00",
      },
      {
        title: "The Blue Sound Rockets",
        loc: "Mainstage",
        map: "Mainstage",
        date: "Samstag, 12:30 - 13:00",
        start: "12:30",
        end: "13:00",
      },
      {
        title: "Big 6",
        loc: "Mainstage",
        map: "Mainstage",
        date: "Samstag, 13:00 - 13:30",
        start: "13:00",
        end: "13:30",
      },
      {
        title: "Ruederer",
        loc: "Mainstage",
        map: "Mainstage",
        date: "Samstag, 14:00 - 15:00",
        start: "14:00",
        end: "15:00",
      },
      {
        title: "Kinderschminken",
        loc: "Die total verrückte HCN-Hütte",
        map: "Die total verrückte HCN-Hütte",
        date: "Samstag, 14:00 - 15:00",
        start: "14:00",
        end: "15:00",
      },
      {
        title: "Kirchturmbesteigung & Kügelibahn",
        loc: "Ref. Kirchgemeinde Neft.",
        map: "Ref. Kirchgemeinde Neft.",
        date: "Samstag, 15:15 - 18:18",
        start: "15:15",
        end: "18:18",
      },
      {
        title: "Musik Verein Neftenbach",
        loc: "Mainstage",
        map: "Mainstage",
        date: "Samstag, 15:45 - 16:45",
        start: "15:45",
        end: "16:45",
      },
      {
        title: "Kleinformation Musik Verein Neftenbach",
        loc: "Mainstage",
        map: "Mainstage",
        date: "Samstag, 16:45 - 17:15",
        start: "16:45",
        end: "17:15",
      },
      {
        title: "Musica Aurora",
        loc: "Mainstage",
        map: "Mainstage",
        date: "Samstag, 17:30 - 18:15",
        start: "17:30",
        end: "18:15",
      },
      {
        title: "Iron Enclave",
        loc: "Mainstage",
        map: "Mainstage",
        date: "Samstag, 19:00 - 20:00",
        start: "19:00",
        end: "20:00",
      },
      {
        title: "Globus und Slash",
        loc: "Wagenschenke",
        map: "Wagenschenke",
        date: "Samstag, 19:00 - 20:00",
        start: "19:00",
        end: "20:00",
      },
      {
        title: "Alex Pezzei",
        loc: "Endstation Männerriege",
        map: "Endstation Männerriege",
        date: "Samstag, 20:00 - 23:00",
        start: "20:00",
        end: "23:00",
      },
      {
        title: "Jahrzente-Party, 60er - heute",
        loc: "Turnerinnen-Bar",
        map: "Turnerinnen-Bar",
        date: "Samstag, 20:00 - 00:00",
        start: "20:00",
        end: "00:00",
      },
      {
        title: "DJ Hubi",
        loc: "Wein-Lounge",
        map: "Wein-Lounge",
        date: "Samstag, 20:00 - 22:00",
        start: "20:00",
        end: "22:00",
      },
      {
        title: "Gorlami",
        loc: "Mainstage",
        map: "Mainstage",
        date: "Samstag, 20:45 - 21:45",
        start: "20:45",
        end: "21:45",
      },
      {
        title: "Joad & the sleepy Drummer",
        loc: "Wagenschenke",
        map: "Wagenschenke",
        date: "Samstag, 20:00 - 21:00",
        start: "20:00",
        end: "21:00",
      },
      {
        title: "DJ Pattmeister",
        loc: "Wagenschenke",
        map: "Wagenschenke",
        date: "Samstag, 21:00 - 00:00",
        start: "21:00",
        end: "00:00",
      },
      {
        title: "JDOB",
        loc: "Mainstage",
        map: "Mainstage",
        date: "Samstag, 22:15 - 23:00",
        start: "22:15",
        end: "23:00",
      },
      {
        title: "LAV x MKEY",
        loc: "Mainstage",
        map: "Mainstage",
        date: "Samstag, 23:00 - 00:00",
        start: "23:00",
        end: "00:00",
      },
    ],
    sunday: [
      {
        title: "Mike Candys",
        loc: "Mainstage",
        map: "Mainstage",
        date: "Samstag, 00:00 - 01:00",
        start: "00:00",
        end: "01:00",
      },
      {
        title: "LAV x MKEY",
        loc: "Wagenschenke",
        map: "Wagenschenke",
        date: "Samstag, 00:00 - 04:00",
        start: "00:00",
        end: "04:00",
      },
      {
        title: "Jahrzente-Party, 60er - heute",
        loc: "Turnerinnen-Bar",
        map: "Turnerinnen-Bar",
        date: "Sonntag, 00:00 - 04:00",
        start: "00:00",
        end: "04:00",
      },
      {
        title: "Luca Steam",
        loc: "Mainstage",
        map: "Mainstage",
        date: "Samstag, 01:00 - 02:00",
        start: "01:00",
        end: "02:00",
      },
      {
        title: "JDOB b2b Luca Steam",
        loc: "Mainstage",
        map: "Mainstage",
        date: "Samstag, 02:30 - 04:00",
        start: "02:30",
        end: "04:00",
      },
      {
        title: "Kirchturmbesteigung & Kügelibahn",
        loc: "Ref. Kirchgemeinde Neft.",
        map: "Ref. Kirchgemeinde Neft.",
        date: "Sonntag, 12:12 - 15:15",
        start: "12:12",
        end: "15:15",
      },
      {
        title: "Her Name Was Claire",
        loc: "Mainstage",
        map: "Mainstage",
        date: "Sonntag, 14:00 - 15:00",
        start: "14:00",
        end: "15:00",
      },
      {
        title: "Kinderschminken",
        loc: "Die total verrückte HCN-Hütte",
        map: "Die total verrückte HCN-Hütte",
        date: "Sonntag, 15:00 - 16:00",
        start: "15:00",
        end: "16:00",
      },
      {
        title: "Two and a Half Twins",
        loc: "Mainstage",
        map: "Mainstage",
        date: "Sonntag, 16:00 - 17:00",
        start: "16:00",
        end: "17:00",
      },
    ],
  };
</script>

<style></style>
