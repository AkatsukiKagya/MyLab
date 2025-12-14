<script setup>
import Navigation from '@/components/Navigation.vue'
import PetDs from './components/Pet-ds.vue';
</script>

<template>
  <div id="app">
    <Navigation />
    <router-view />
  </div>
</template>

<style>
#app {
  padding-top: 70px;
}
</style>
