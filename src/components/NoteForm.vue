<template>
    <form @submit.prevent="submitNote">
        <label class="field">
            название культуры
            <input
                v-model.trim="form.cropName"
                type="text"
                list="crop-options"
                placeholder="начни вводить..."
                required
            >
        </label>

        <label class="field">
            качество урожая
            <select v-model="form.quality">
                <option value="normal">обычное</option>
                <option value="silver">серебряное</option>
                <option value="gold">золотое</option>
                <option value="iridium">иридиевое</option>
            </select>
        </label>

        <fieldset>
            <legend>сезоны</legend>

            <label>
                <input v-model="form.seasons" type="checkbox" value="spring">
                весна
            </label>

            <label>
                <input v-model="form.seasons" type="checkbox" value="summer">
                лето
            </label>

            <label>
                <input v-model="form.seasons" type="checkbox" value="fall">
                осень
            </label>

            <label>
                <input v-model="form.seasons" type="checkbox" value="winter">
                зима
            </label>
        </fieldset>

        <div class="form-metrics">
            <label class="field">
                дней роста
                <input
                    v-model.number="form.growthDays"
                    type="number"
                    min="1"
                >
            </label>

            <label class="field">
                цена семян
                <span class="money-input">
                    <input
                        v-model.number="form.seedCost"
                        type="number"
                        min="0"
                    >
                    <span>зол.</span>
                </span>
            </label>

            <label class="field">
                стоимость продажи одного плода
                <span class="money-input">
                    <input
                        v-model.number="form.fruitPrice"
                        type="number"
                        min="0"
                    >
                    <span>зол.</span>
                </span>
            </label>

            <label class="field">
                плодов за сбор
                <input
                    v-model.number="form.harvestQuantity"
                    type="number"
                    min="1"
                >
            </label>
        </div>

        <label class="field">
            <input v-model="form.isRepeatable" type="checkbox">
            повторное плодоношение
        </label>

        <label v-if="form.isRepeatable" class="field">
            дней между сборами
            <input
                v-model.number="form.repeatInterval"
                type="number"
                min="1"
            >
        </label>

        <label class="field">
            источник семян
            <input v-model.trim="form.seedSource" type="text">
        </label>

        <label class="field">
            наблюдения
            <textarea v-model.trim="form.observations" rows="2"></textarea>
        </label>

        <button type="submit">
            {{ note ? 'сохранить' : 'добавить' }}
        </button>

        <button v-if="note" type="button" @click="emit('cancel')">
            отменить
        </button>

        <p class="form-footnote">
            * неуказанная цена семян считается равной нулю,
            а неуказанное количество плодов — единице.
            прибыль рассчитывается для первого сбора.
        </p>
    </form>
</template>

<script setup>
import { reactive } from 'vue';

const props = defineProps({
    note: {
        type: Object,
        default: null,
    },
});

const emit = defineEmits(['submit', 'cancel']);

function createEmptyForm() {
    return {
        cropName: '',
        quality: 'normal',
        seasons: [],
        growthDays: '',
        seedCost: '',
        fruitPrice: '',
        harvestQuantity: '',
        isRepeatable: false,
        repeatInterval: '',
        seedSource: '',
        observations: '',
    };
}

const form = reactive({
    ...createEmptyForm(),
    ...props.note,
    seasons: [...(props.note?.seasons ?? [])],
});

function submitNote() {
    if (!form.cropName) {
        return;
    }

    emit('submit', {
        ...form,
        seasons: [...form.seasons],
        repeatInterval: form.isRepeatable ? form.repeatInterval : '',
    });

    if (!props.note) {
        Object.assign(form, createEmptyForm());
    }
}
</script>

<style scoped>
.form-footnote {
    margin: 16px 0 0;
    color: #786044;
    font-size: 12px;
    line-height: 1.6;
}
</style>