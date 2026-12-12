<script setup lang="ts">
// The Zuechtungsspiel: a herd of eight animals with one feature. Learners tick two parents and press the button for the
// next generation. The young inherit about the mean of the parents. Over five generations the mean of the herd moves
// towards the choice. Every animal is a checkbox with its value in words, not only as a bar. The texts and the start
// herd come as props; its logic is in Zuechtungsspiel.ts. It is a display, not an exercise.
import { computed, ref } from "vue";
import { WERT_MAX, mittel, naechsteGeneration } from "./Zuechtungsspiel.ts";

defineOptions({ nojs: "caption" });

const props = defineProps<{
  /** The name of the feature, for example "Eier pro Woche". */
  merkmal: string;
  /** The values of the first herd, from 1 to 7. */
  start: number[];
  /** How many generations the game has. */
  generationen: number;
  /** The word for one animal, for example "Henne". */
  tierWort: string;
  /** The title of the list of animals. */
  herdeTitel: string;
  /** The words before the number of the generation. */
  generationWort: string;
  /** The text of the button for the next generation. */
  weiterText: string;
  /** The text of the button to start again. */
  neuText: string;
  /** The word for the mean of the herd. */
  mittelWort: string;
  /** The instruction while fewer or more than two parents are chosen. */
  hinweis: string;
  /** The sentence at the end of the game; it names the mean at the start and at the end. */
  endeText: string;
  /** The word for a mean that has risen, for example "gestiegen". */
  steigtWort: string;
  /** The word for a mean that has fallen, for example "gesunken". */
  sinktWort: string;
  /** The word for a mean that has stayed the same. */
  gleichWort: string;
}>();

const herde = ref<number[]>([...props.start]);
const generation = ref(0);
const gewaehlt = ref<number[]>([]);
const verlauf = ref<number[]>([mittel(props.start)]);

const fertig = computed(() => generation.value >= props.generationen);
const bereit = computed(() => gewaehlt.value.length === 2 && !fertig.value);

function umschalten(index: number): void {
  const i = gewaehlt.value.indexOf(index);
  if (i >= 0) gewaehlt.value = gewaehlt.value.filter((x) => x !== index);
  else if (gewaehlt.value.length < 2) gewaehlt.value = [...gewaehlt.value, index];
}

function weiter(): void {
  if (!bereit.value) return;
  const [a, b] = gewaehlt.value;
  const eltern: [number, number] = [herde.value[a ?? 0] ?? 1, herde.value[b ?? 0] ?? 1];
  generation.value += 1;
  herde.value = naechsteGeneration(eltern, generation.value, props.start.length);
  gewaehlt.value = [];
  verlauf.value = [...verlauf.value, mittel(herde.value)];
}

function neu(): void {
  herde.value = [...props.start];
  generation.value = 0;
  gewaehlt.value = [];
  verlauf.value = [mittel(props.start)];
}

const zahl = (x: number | undefined): string => String(x ?? "").replace(".", ",");
const ende = computed(() => {
  const von = verlauf.value[0] ?? 0;
  const bis = verlauf.value[verlauf.value.length - 1] ?? 0;
  const verb = bis > von ? props.steigtWort : bis < von ? props.sinktWort : props.gleichWort;
  return props.endeText.replace("{start}", zahl(von)).replace("{ende}", zahl(bis)).replace("{verb}", verb);
});
</script>

<template>
  <section class="spiel">
    <p class="spiel-kopf">
      <strong>{{ generationWort }} {{ generation }}</strong> · {{ mittelWort }}: {{ zahl(mittel(herde)) }} ({{
        merkmal
      }})
    </p>
    <fieldset class="spiel-herde" :disabled="fertig">
      <legend>{{ herdeTitel }}</legend>
      <label v-for="(w, i) in herde" :key="i" class="spiel-tier" :class="{ 'spiel-gewaehlt': gewaehlt.includes(i) }">
        <input type="checkbox" :checked="gewaehlt.includes(i)" @change="umschalten(i)" />
        <span class="spiel-name">{{ tierWort }} {{ i + 1 }}: {{ w }}</span>
        <span class="spiel-balken" aria-hidden="true"
          ><span class="spiel-fuellung" :style="{ width: `${(w / WERT_MAX) * 100}%` }"></span
        ></span>
      </label>
    </fieldset>
    <p v-if="!bereit && !fertig" class="spiel-hinweis">{{ hinweis }}</p>
    <div class="spiel-knoepfe">
      <button type="button" :disabled="!bereit" @click="weiter">{{ weiterText }}</button>
      <button type="button" @click="neu">{{ neuText }}</button>
    </div>
    <p v-if="fertig" class="spiel-ende" role="status">{{ ende }}</p>
  </section>
</template>

<style scoped>
.spiel {
  margin: 1rem 0;
}
.spiel-herde {
  display: grid;
  gap: 0.4rem;
  padding: 0.75rem;
  margin: 0.5rem 0;
  border: 1px solid var(--page-border);
  border-radius: 6px;
}
.spiel-tier {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.25rem 0.5rem;
  align-items: center;
  min-height: 44px;
  padding: 0.25rem 0.4rem;
  border-radius: 6px;
  border: 1px solid transparent;
}
.spiel-gewaehlt {
  border-color: var(--page-accent);
  background: var(--page-surface);
}
.spiel-tier input {
  width: 1.25rem;
  height: 1.25rem;
}
.spiel-balken {
  grid-column: 2;
  display: block;
  height: 0.5rem;
  background: var(--page-border);
  border-radius: 4px;
}
.spiel-fuellung {
  display: block;
  height: 100%;
  background: var(--page-accent);
  border-radius: 4px;
}
.spiel-knoepfe {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.spiel-knoepfe button {
  min-height: 44px;
  padding: 0 1rem;
  font: inherit;
  color: var(--page-on-accent);
  background: var(--page-accent);
  border: 0;
  border-radius: 6px;
  cursor: pointer;
}
.spiel-knoepfe button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.spiel-hinweis,
.spiel-ende {
  margin: 0.5rem 0;
}
</style>
