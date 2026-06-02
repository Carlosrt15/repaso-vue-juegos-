<script setup>
import { RouterLink, RouterView } from 'vue-router'
import Menu from './components/Menu.vue';
</script>

<template>
  <h1>Catalago de videojuegos</h1>

    
    <Menu />
    
  
  <hr>
  <main>
    <RouterView />
  </main>
  
</template>

<style scoped>

</style>
