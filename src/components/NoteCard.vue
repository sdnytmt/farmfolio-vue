<template>
    <article
        class="note-item"
        :data-season="note.seasons[0]"
    >
        <NoteForm
            v-if="isEditing"
            :note="note"
            @submit="emit('update', $event)"
            @cancel="emit('cancel')"
        />

        <template v-else>
            <div class="note-heading">
                <h3>
                    <img
                        v-if="cropImage"
                        :src="cropImage"
                        :alt="note.cropName"
                        class="crop-image"
                    >
                    {{ note.cropName }}
                </h3>

                <div class="note-seasons">
                    <span
                        v-for="season in note.seasons"
                        :key="season"
                        class="note-season"
                        :data-season="season"
                    >
                        {{ seasons[season] }}
                    </span>
                </div>
            </div>

            <p class="note-meta">
                качество: {{ qualities[note.quality] }}
            </p>

            <p v-if="hasValue(note.growthDays)" class="note-meta">
                дней роста: {{ note.growthDays }}
            </p>

            <span v-if="hasValue(note.seedCost)" class="note-money">
                цена семян: {{ note.seedCost }} зол.
            </span>

            <span v-if="hasValue(note.fruitPrice)" class="note-money">
                стоимость продажи одного плода: {{ note.fruitPrice }} зол.
            </span>

            <p v-if="hasValue(note.harvestQuantity)" class="note-meta">
                плодов за сбор: {{ note.harvestQuantity }}
            </p>

            <p v-if="note.isRepeatable" class="note-meta">
                повторное плодоношение: да
            </p>

            <p
                v-if="note.isRepeatable && hasValue(note.repeatInterval)"
                class="note-meta"
            >
                интервал: {{ note.repeatInterval }} дн.
            </p>

            <p v-if="note.seedSource" class="note-meta">
                источник семян: {{ note.seedSource }}
            </p>

            <p v-if="note.observations" class="note-observation">
                {{ note.observations }}
            </p>

            <p v-if="profit !== null" class="note-meta">
                прибыль первого сбора:
                <strong
                    class="note-profit"
                    :class="{
                        'positive-profit': profit > 0,
                        'negative-profit': profit < 0,
                    }"
                >
                    {{ profit > 0 ? '+' : '' }}{{ profit }} зол.
                </strong>
            </p>

            <div class="note-actions">
                <button @click="emit('edit')">редактировать</button>
                <button @click="emit('delete')">удалить</button>
            </div>
        </template>
    </article>
</template>

<script setup>
import { computed } from 'vue';
import NoteForm from './NoteForm.vue';
import { getCropImage } from '../api/crops.js';
import { calculateHarvest } from '../utils/calculations.js';
import { useCropsStore } from '../stores/crops.js';

const props = defineProps({
    note: {
        type: Object,
        required: true,
    },
    isEditing: {
        type: Boolean,
        default: false,
    },
});

const emit = defineEmits([
    'edit',
    'update',
    'delete',
    'cancel',
]);

const cropsStore = useCropsStore();

const seasons = {
    spring: 'весна',
    summer: 'лето',
    fall: 'осень',
    winter: 'зима',
};

const qualities = {
    normal: 'обычное',
    silver: 'серебряное',
    gold: 'золотое',
    iridium: 'иридиевое',
};

const cropImage = computed(() => {
    const crop = cropsStore.crops.find(crop =>
        crop.name.toLowerCase() === props.note.cropName.toLowerCase()
    );

    return crop?.image ? getCropImage(crop) : null;
});

const profit = computed(() => calculateHarvest(props.note).profit);

function hasValue(value) {
    return value !== '' && value != null;
}
</script>

<style scoped>
.crop-image {
    width: 32px;
    height: 32px;
    object-fit: contain;
    image-rendering: pixelated;
}

.note-profit {
    padding: 1px 5px;
}

.positive-profit {
    background-color: #dce6bf;
    color: #294223;
}

.negative-profit {
    background-color: #f0c2a8;
    color: #a34838;
}
</style>