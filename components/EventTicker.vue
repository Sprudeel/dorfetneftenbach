<template>
  <FPBox
          col="2"
          row="1"
          title="Was geschieht wann?"
          class="overflow-scroll overflow-x-hidden h-128"
        >
          <div v-if="day <= 25">
            <TDay day="Freitag" />
            <TItem
              v-for="event in events.friday"
              :title="event.title"
              :loc="event.loc"
              :date="event.date"
              :map="event.map"
              :current="event.start <= clock ? true : false"
              :finished="event.end <= clock ? true : false"
            />
            <TDay day="Samstag" />
            <TDay day="Sonntag" />
          </div>
        </FPBox>
</template>

<script lang="ts" setup>
const day = new Date().getDate()
const hours = new Date().getHours()
const minutes = new Date().getMinutes()
const clock = hours + ":" + minutes
const events = {
  friday: [
    {
      title: "Eröffnung Dorfet",
      loc: "Riesenrad Chilbi",
      map: "Zanolla",
      date: "Freitag, 18:00 - 19:00",
      start: "18:00",
      end: "19:00"
    },
  ]
}
</script>

<style>

</style>