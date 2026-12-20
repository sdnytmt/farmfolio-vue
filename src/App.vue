<template>
    <Header />
    <RouterView />
</template>

<script setup>
import { onMounted } from 'vue';
import Header from './components/Header.vue';
import { useCropsStore } from './stores/crops.js';

const cropsStore = useCropsStore();

onMounted(cropsStore.loadCrops);
</script>