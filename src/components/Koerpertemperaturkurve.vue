<script setup lang="ts">
// The Koerpertemperaturkurve: the body temperature of one animal through the year (solid line, round points) next to
// the outside temperature (dashed line, square points). Learners choose the animal. The two lines differ by line style
// and point shape, not by colour alone, and the values are also listed as text below. The names, months and numbers
// come as props. Its logic is in Koerpertemperaturkurve.ts. It is a display, not an exercise.
import { computed, ref, useId } from "vue";
import { FLAECHE, beschreibung, linie, marken, xVon, yVon } from "./Koerpertemperaturkurve.ts";

defineOptions({ nojs: "caption" });

const props = defineProps<{
  /** The animals that can be chosen: name and the body temperature for each month. */
  tiere: { name: string; werte: number[] }[];
  /** The outside temperature for each month. */
  aussen: number[];
  /** The names of the months, as short as the chart needs them. */
  monate: string[];
  /** The label of the selection. */
  wahlTitel: string;
  /** The name of the line of the outside temperature. */
  aussenName: string;
  /** The name of the line of the animal's body. */
  tierName: string;
  /** The unit of the temperatures, for example °C. */
  einheit: string;
  /** The index of the animal chosen at the start (counted from 0). */
  start: number;
}>();

const id = useId();
const wahl = ref(Math.min(Math.max(Math.round(props.start), 0), Math.max(props.tiere.length - 1, 0)));
const tier = computed(() => props.tiere[wahl.value] ?? { name: "", werte: [] });
const text = computed(() => beschreibung(props.monate, tier.value.werte, props.aussen, tier.value.name, props.einheit));
const achse = marken();
</script>

<template>
  <figure class="kurve">
    <label :for="`${id}-w`" class="kurve-wahl"
      >{{ wahlTitel }}
      <select :id="`${id}-w`" v-model.number="wahl">
        <option v-for="(t, i) in tiere" :key="i" :value="i">{{ t.name }}</option>
      </select>
    </label>
    <svg viewBox="0 0 360 200" role="img" :aria-label="`${tier.name}: ${text}`" class="kurve-bild">
      <g v-for="m in achse" :key="m.wert">
        <line :x1="FLAECHE.links" :x2="FLAECHE.rechts" :y1="m.y" :y2="m.y" class="kurve-gitter" />
        <text :x="FLAECHE.links - 4" :y="m.y + 4" text-anchor="end" class="kurve-zahl">{{ m.wert }}</text>
      </g>
      <polyline :points="linie(aussen)" class="kurve-aussen" />
      <rect
        v-for="(w, i) in aussen"
        :key="`a${i}`"
        :x="xVon(i, aussen.length) - 3"
        :y="yVon(w) - 3"
        width="6"
        height="6"
        class="kurve-aussen-punkt"
      />
      <polyline :points="linie(tier.werte)" class="kurve-tier" />
      <circle
        v-for="(w, i) in tier.werte"
        :key="`t${i}`"
        :cx="xVon(i, tier.werte.length)"
        :cy="yVon(w)"
        r="3.5"
        class="kurve-tier-punkt"
      />
      <text
        v-for="(m, i) in monate"
        :key="m"
        :x="xVon(i, monate.length)"
        y="186"
        text-anchor="middle"
        class="kurve-monat"
      >
        {{ m }}
      </text>
    </svg>
    <ul class="kurve-legende">
      <li><span class="kurve-zeichen kurve-zeichen-tier" aria-hidden="true"></span>{{ tierName }}: {{ tier.name }}</li>
      <li><span class="kurve-zeichen kurve-zeichen-aussen" aria-hidden="true"></span>{{ aussenName }}</li>
    </ul>
  </figure>
</template>

<style scoped>
.kurve {
  margin: 1rem 0;
}
.kurve-wahl {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}
.kurve-wahl select {
  min-height: 44px;
  max-width: 100%;
  padding: 0 0.5rem;
  font: inherit;
  color: var(--page-text);
  background: var(--page-surface);
  border: 1px solid var(--page-border);
  border-radius: 6px;
}
.kurve-bild {
  width: 100%;
  height: auto;
  background: var(--page-surface);
  border: 1px solid var(--page-border);
  border-radius: 6px;
}
.kurve-gitter {
  stroke: var(--page-border);
  stroke-width: 1;
}
.kurve-zahl,
.kurve-monat {
  fill: var(--page-muted);
  font-size: 10px;
}
.kurve-tier {
  fill: none;
  stroke: var(--page-text);
  stroke-width: 2.5;
}
.kurve-tier-punkt {
  fill: var(--page-text);
}
.kurve-aussen {
  fill: none;
  stroke: var(--page-accent);
  stroke-width: 2.5;
  stroke-dasharray: 6 4;
}
.kurve-aussen-punkt {
  fill: var(--page-accent);
}
.kurve-legende {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1.25rem;
  padding: 0;
  margin: 0.5rem 0 0;
  list-style: none;
}
.kurve-zeichen {
  display: inline-block;
  width: 1.5rem;
  margin-right: 0.4rem;
  vertical-align: middle;
}
.kurve-zeichen-tier {
  border-top: 3px solid var(--page-text);
}
.kurve-zeichen-aussen {
  border-top: 3px dashed var(--page-accent);
}
</style>
