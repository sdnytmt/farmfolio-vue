import { defineStore } from 'pinia';
import { ref } from 'vue';
import { fetchCrops } from '../api/crops.js';

export const useCropsStore = defineStore('crops', () => {
    const crops = ref([]);
    const isLoading = ref(false);
    const error = ref('');

    async function loadCrops() {
        if (crops.value.length || isLoading.value) {
            return;
        }

        isLoading.value = true;
        error.value = '';

        try {
            crops.value = await fetchCrops();
        } catch {
            error.value = 'Каталог культур недоступен.';
        } finally {
            isLoading.value = false;
        }
    }

    return {
        crops,
        isLoading,
        error,
        loadCrops,
    };
});