<script setup>
import { ref, onMounted, computed } from "vue";

const juegos = ref([]);

onMounted(async () => {
  const res = await fetch("http://localhost:3000/juegos");
  juegos.value = await res.json();
});
// calcular nota media
function media(arr) {
  if (arr.length === 0) return 0;
  return arr.reduce((suma, v) => suma + v, 0) / arr.length;
}

const topJuegos = computed(() =>
  [...juegos.value]
    .sort((a, b) => media(b.valoraciones) - media(a.valoraciones))
    .slice(0, 5) // 5 por que solo quieres mostrar 5 
);
</script>

<template>
  <h2>Ranking</h2>

  <ul>
    <li v-for="juego in topJuegos" :key="juego.id">
      {{ juego.titulo }} - nota: {{ media(juego.valoraciones).toFixed(2) }}
    </li>
  </ul>
</template>

<style scoped></style>
