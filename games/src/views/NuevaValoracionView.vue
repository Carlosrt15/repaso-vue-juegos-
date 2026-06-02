<script setup>
import { ref, onMounted } from "vue";

const juegos = ref([]);
const juegoSel = ref(""); // id del juego elegido
const valoracion = ref(null); // nota elegida (1-10)

onMounted(async () => {
  const res = await fetch("http://localhost:3000/juegos");
  juegos.value = await res.json();
});

async function valorar() {
  // todos los campos obligatorios
  if (!juegoSel.value || !valoracion.value) {
    alert("Elige un juego y una valoración");
    return;
  }

  // 1. pedir el juego elegido para ver sus valoraciones actuales
  const res = await fetch(`http://localhost:3000/juegos/${juegoSel.value}`);
  const juego = await res.json();

  // 2. añadir la nueva nota al array
  const nuevasValoraciones = [...juego.valoraciones, Number(valoracion.value)];

  // 3. guardar solo ese campo con PATCH
  await fetch(`http://localhost:3000/juegos/${juegoSel.value}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ valoraciones: nuevasValoraciones }),
  });


  juegoSel.value = "";
  valoracion.value = null;
}
</script>

<template>
  <h2>Nueva valoración</h2>

  <label
    >Juego:
    <select v-model="juegoSel">
      <option value="">-- elige un juego --</option>
      <option v-for="juego in juegos" :key="juego.id" :value="juego.id">
        {{ juego.titulo }}
      </option>
    </select>
  </label>

  <p>Valoración:</p>
  <label v-for="n in 10" :key="n">
    <input type="radio" :value="n" v-model="valoracion" /> {{ n }}
  </label>
  <br />

  <button @click="valorar">Valorar</button>
</template>

<style scoped></style>
