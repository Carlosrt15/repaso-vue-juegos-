<script setup>
import { ref } from "vue";

const titulo = ref("");
const codigo = ref("");
const plataformas = ref("");   // texto plano: "PC, Switch"
const anio = ref("");
const genero = ref("");

//---------------------------------------------

async function guardar() {
  // validar el código con expresión regular: 3 mayúsculas, guion, 3 dígitos
  const patron = /^[A-Z]{3}-\d{3}$/;
  if (!patron.test(codigo.value)) {
    alert("El código debe tener el formato AAA-000");
    return;
  }

  const nuevoJuego = {
    titulo: titulo.value,
    codigo: codigo.value,
    plataformas: plataformas.value.split(",").map(p => p.trim()), // texto → array
    anio: Number(anio.value),
    genero: genero.value,
    valoraciones: []   //  vacío al crear
  };

  await fetch("http://localhost:3000/juegos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(nuevoJuego)
  });

  
  titulo.value = "";
  codigo.value = "";
  plataformas.value = "";
  anio.value = "";
  genero.value = "";
}


</script>

<template>
  <h2>Alta juego</h2>

 
 

  <label>Título: <input v-model="titulo"></label><br>
  <label>Código (AAA-000): <input v-model="codigo"></label><br>
  <label>Plataformas (separadas por comas): <input v-model="plataformas"></label><br>
  <label>Año: <input type="number" v-model="anio"></label><br>
  <label>Género: <input v-model="genero"></label><br>

  <button @click="guardar">Guardar</button>

  
</template>

<style scoped>

</style>