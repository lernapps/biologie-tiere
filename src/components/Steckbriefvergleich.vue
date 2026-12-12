<script setup lang="ts">
// The Steckbriefvergleich: two animals side by side, one row per feature. Learners choose which two animals to
// compare with two selections. Equal values carry a word ("gleich"), not only a colour. All texts and the data come as
// props; its logic is in Steckbriefvergleich.ts. It is a display, not an exercise.
import { computed, ref, useId } from "vue";
import { auswahl, unterschiede, zeilen, type Tier } from "./Steckbriefvergleich.ts";

defineOptions({ nojs: "caption" });

const props = defineProps<{
  /** The animals that can be chosen: name and one value per feature. */
  tiere: { name: string; werte: string[] }[];
  /** The features, one per row, in the order of the values. */
  merkmale: string[];
  /** The label of the first column. */
  merkmalTitel: string;
  /** The label of the left selection. */
  linksTitel: string;
  /** The label of the right selection. */
  rechtsTitel: string;
  /** The word for a feature that is the same in both animals. */
  gleichWort: string;
  /** The introduction of the list of equal features. */
  gleichSatz: string;
  /** The introduction of the list of different features. */
  verschiedenSatz: string;
  /** The index of the animal on the left at the start (counted from 0). */
  startLinks: number;
  /** The index of the animal on the right at the start (counted from 0). */
  startRechts: number;
}>();

const id = useId();
const links = ref(auswahl(props.startLinks, props.tiere.length));
const rechts = ref(auswahl(props.startRechts, props.tiere.length));
const a = computed<Tier>(() => props.tiere[links.value] ?? { name: "", werte: [] });
const b = computed<Tier>(() => props.tiere[rechts.value] ?? { name: "", werte: [] });
const liste = computed(() => zeilen(a.value, b.value, props.merkmale));
const unterschied = computed(() => unterschiede(a.value, b.value, props.merkmale));
</script>

<template>
  <div class="steckbriefvergleich">
    <div class="steckbriefvergleich-wahl">
      <label :for="`${id}-l`" class="steckbriefvergleich-feld"
        >{{ linksTitel }}
        <select :id="`${id}-l`" v-model.number="links">
          <option v-for="(t, i) in tiere" :key="i" :value="i">{{ t.name }}</option>
        </select>
      </label>
      <label :for="`${id}-r`" class="steckbriefvergleich-feld"
        >{{ rechtsTitel }}
        <select :id="`${id}-r`" v-model.number="rechts">
          <option v-for="(t, i) in tiere" :key="i" :value="i">{{ t.name }}</option>
        </select>
      </label>
    </div>
    <table class="steckbriefvergleich-tabelle" role="table">
      <thead role="rowgroup" class="steckbriefvergleich-kopf">
        <tr role="row">
          <th scope="col" role="columnheader">{{ merkmalTitel }}</th>
          <th scope="col" role="columnheader">{{ a.name }}</th>
          <th scope="col" role="columnheader">{{ b.name }}</th>
        </tr>
      </thead>
      <tbody role="rowgroup">
        <tr v-for="z in liste" :key="z.merkmal" role="row" :class="{ 'steckbriefvergleich-gleich': z.gleich }">
          <th scope="row" role="rowheader">{{ z.merkmal }}</th>
          <td role="cell" :data-tier="a.name">{{ z.links }}</td>
          <td role="cell" :data-tier="b.name">
            {{ z.rechts }}<span v-if="z.gleich" class="steckbriefvergleich-marke"> ({{ gleichWort }})</span>
          </td>
        </tr>
      </tbody>
    </table>
    <p class="steckbriefvergleich-satz">
      <strong>{{ gleichSatz }}</strong> {{ unterschied.gleich.length ? unterschied.gleich.join(", ") : "–" }}
    </p>
    <p class="steckbriefvergleich-satz">
      <strong>{{ verschiedenSatz }}</strong>
      {{ unterschied.verschieden.length ? unterschied.verschieden.join(", ") : "–" }}
    </p>
  </div>
</template>

<style scoped>
.steckbriefvergleich {
  margin: 1rem 0;
}
.steckbriefvergleich-wahl {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  margin-bottom: 0.75rem;
}
.steckbriefvergleich-feld {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-weight: 600;
}
.steckbriefvergleich-feld select {
  min-height: 44px;
  padding: 0 0.5rem;
  font: inherit;
  color: var(--page-text);
  background: var(--page-surface);
  border: 1px solid var(--page-border);
  border-radius: 6px;
}
.steckbriefvergleich-tabelle {
  width: 100%;
  border-collapse: collapse;
}
.steckbriefvergleich-tabelle th,
.steckbriefvergleich-tabelle td {
  padding: 0.4rem 0.5rem;
  text-align: left;
  vertical-align: top;
  border-bottom: 1px solid var(--page-border);
  overflow-wrap: break-word;
  hyphens: auto;
}
.steckbriefvergleich-gleich td {
  background: var(--page-right-background);
}
.steckbriefvergleich-marke {
  color: var(--page-muted);
  font-size: 0.85em;
}
.steckbriefvergleich-satz {
  margin: 0.4rem 0 0;
}
@media (max-width: 34rem) {
  /* narrow screens: each feature is a block, its name above and the two animals side by side below */
  .steckbriefvergleich-kopf {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
  .steckbriefvergleich-tabelle,
  .steckbriefvergleich-tabelle tbody {
    display: block;
  }
  .steckbriefvergleich-tabelle tr {
    display: grid;
    grid-template-columns: 1fr 1fr;
    border-bottom: 1px solid var(--page-border);
  }
  .steckbriefvergleich-tabelle th[scope="row"] {
    grid-column: 1 / -1;
    border-bottom: none;
    padding-bottom: 0;
  }
  .steckbriefvergleich-tabelle td {
    border-bottom: none;
  }
  .steckbriefvergleich-tabelle td::before {
    content: attr(data-tier);
    display: block;
    color: var(--page-muted);
    font-size: 0.8em;
  }
}
</style>
